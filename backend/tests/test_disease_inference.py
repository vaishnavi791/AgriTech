"""End-to-end verification for the disease model on a supported runtime."""

import asyncio
import json
import unittest
from pathlib import Path
from unittest.mock import AsyncMock, patch

from fastapi.testclient import TestClient
import numpy as np
from PIL import Image

from app.main import app
from app.services.disease_service import (
    DISEASE_CLASSES,
    DiseaseService,
    disease_service,
    preprocess_image,
)


REPOSITORY_ROOT = Path(__file__).resolve().parents[2]
SAMPLE_IMAGE = REPOSITORY_ROOT / "frontend" / "public" / "images" / "leaf-specimen.jpg"
PREDICTION_URL = "/api/disease/predict"


class DiseaseInferenceTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.mongo_connect_patch = patch(
            "app.main.connect_to_mongo", new_callable=AsyncMock
        )
        cls.mongo_close_patch = patch(
            "app.main.close_mongo_connection", new_callable=AsyncMock
        )
        cls.mongo_connect_patch.start()
        cls.mongo_close_patch.start()
        cls.client = TestClient(app)
        cls.client.__enter__()

    @classmethod
    def tearDownClass(cls) -> None:
        cls.client.__exit__(None, None, None)
        cls.mongo_connect_patch.stop()
        cls.mongo_close_patch.stop()

    def test_sample_preprocessing_matches_model_input(self) -> None:
        with Image.open(SAMPLE_IMAGE) as image:
            batch = preprocess_image(image)

        self.assertEqual(batch.shape, (1, 224, 224, 3))
        self.assertEqual(batch.dtype, np.float32)
        self.assertGreaterEqual(float(batch.min()), 0.0)
        self.assertLessEqual(float(batch.max()), 1.0)

    def test_model_loads_with_expected_input_and_output_shapes(self) -> None:
        self.assertTrue(
            disease_service.is_model_loaded,
            "Disease model did not load; check the TensorFlow runtime and model artifact.",
        )
        self.assertEqual(tuple(disease_service._model.input_shape), (None, 224, 224, 3))
        self.assertEqual(tuple(disease_service._model.output_shape), (None, 38))
        self.assertEqual(len(DISEASE_CLASSES), 38)

    def test_tensorflow_import_runtime_error_leaves_service_unavailable(self) -> None:
        service = DiseaseService()
        original_import = __import__

        def import_with_blocked_tensorflow(name, *args, **kwargs):
            if name == "tf_keras":
                raise RuntimeError("TensorFlow import blocked")
            return original_import(name, *args, **kwargs)

        with patch("builtins.__import__", side_effect=import_with_blocked_tensorflow):
            asyncio.run(service.load_model())

        self.assertFalse(service.is_model_loaded)

    def test_sample_image_returns_a_real_mapped_prediction(self) -> None:
        self.assertTrue(SAMPLE_IMAGE.is_file(), f"Sample image is missing: {SAMPLE_IMAGE}")
        with SAMPLE_IMAGE.open("rb") as image_file:
            response = self.client.post(
                PREDICTION_URL,
                files={"file": (SAMPLE_IMAGE.name, image_file, "image/jpeg")},
            )

        self.assertEqual(response.status_code, 200, response.text)
        payload = response.json()
        class_index = payload["predicted_class_index"]
        confidence = payload["confidence"]
        self.assertIs(payload["success"], True)
        self.assertGreaterEqual(class_index, 0)
        self.assertLess(class_index, len(DISEASE_CLASSES))
        self.assertEqual(payload["prediction"], DISEASE_CLASSES[class_index])
        self.assertGreaterEqual(confidence, 0.0)
        self.assertLessEqual(confidence, 1.0)

        print(
            "ACTUAL_DISEASE_PREDICTION "
            + json.dumps(
                {
                    "sample": SAMPLE_IMAGE.relative_to(REPOSITORY_ROOT).as_posix(),
                    "class_index": class_index,
                    "prediction": payload["prediction"],
                    "confidence": confidence,
                },
                sort_keys=True,
            )
        )

    def test_invalid_images_return_bad_request(self) -> None:
        invalid_uploads = (
            (
                "notes.txt",
                b"not an image",
                "text/plain",
                "Invalid file type. Only JPEG, PNG, and WebP images are accepted.",
            ),
            (
                "broken.jpg",
                b"not a decodable JPEG",
                "image/jpeg",
                "Uploaded file is corrupted or unreadable as an image.",
            ),
        )
        original_model = disease_service._model
        disease_service._model = None
        try:
            for filename, contents, content_type, expected_message in invalid_uploads:
                with self.subTest(filename=filename):
                    response = self.client.post(
                        PREDICTION_URL,
                        files={"file": (filename, contents, content_type)},
                    )
                    self.assertEqual(response.status_code, 400, response.text)
                    self.assertIs(response.json()["success"], False)
                    self.assertEqual(
                        response.json()["error"]["message"],
                        expected_message,
                    )
        finally:
            disease_service._model = original_model

    def test_unavailable_model_returns_service_unavailable(self) -> None:
        original_model = disease_service._model
        disease_service._model = None
        try:
            with SAMPLE_IMAGE.open("rb") as image_file:
                response = self.client.post(
                    PREDICTION_URL,
                    files={"file": (SAMPLE_IMAGE.name, image_file, "image/jpeg")},
                )
        finally:
            disease_service._model = original_model

        self.assertEqual(response.status_code, 503, response.text)
        self.assertIs(response.json()["success"], False)
        self.assertEqual(
            response.json()["error"]["message"],
            "Disease detection model service is currently unavailable.",
        )


if __name__ == "__main__":
    unittest.main()
