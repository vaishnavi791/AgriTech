import math

from fastapi import APIRouter, HTTPException, status

from app.schemas.soil import (
    SoilModelInputRequest,
    SoilModelInputsResponse,
    SoilDistrictRequest,
    SoilDistrictResponse,
)

from app.services.soil_lookup import (
    SoilLookupError,
    lookup_nearest_soil,
    lookup_soil_by_district,
)


router = APIRouter(prefix="/soil", tags=["Soil Service"])


@router.post(
    "/model-inputs",
    response_model=SoilModelInputsResponse,
    status_code=status.HTTP_200_OK,
    responses={
        status.HTTP_400_BAD_REQUEST: {
            "description": "Invalid request or missing soil data"
        },
        status.HTTP_500_INTERNAL_SERVER_ERROR: {
            "description": "Server error while processing soil data"
        },
    },
)
async def soil_model_inputs(request: SoilModelInputRequest):
    """Return available soil measurements for a coordinate."""

    try:
        soil_record = lookup_nearest_soil(
            request.latitude,
            request.longitude,
        )
        values = {}
        for field, source_field in (("N", "N"), ("P", "P"), ("K", "K"), ("ph", "pH")):
            try:
                value = float(soil_record.get(source_field))
            except (TypeError, ValueError) as exc:
                raise SoilLookupError(
                    f"Nearest soil record has no valid {field} value."
                ) from exc
            if not math.isfinite(value):
                raise SoilLookupError(
                    f"Nearest soil record has no valid {field} value."
                )
            values[field] = value

        return SoilModelInputsResponse(**values, soil_record=soil_record)

    except SoilLookupError as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(exc),
        )

    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(exc),
        )


@router.post(
    "/model-inputs-by-district",
    response_model=SoilDistrictResponse,
    status_code=status.HTTP_200_OK,
    responses={
        status.HTTP_400_BAD_REQUEST: {
            "description": "Invalid state, district, or missing soil data"
        },
        status.HTTP_500_INTERNAL_SERVER_ERROR: {
            "description": "Server error while processing soil data"
        },
    },
)
async def soil_model_inputs_by_district(
    request: SoilDistrictRequest,
):
    """Return representative soil inputs for a state/district."""

    try:
        soil_data = lookup_soil_by_district(
            request.state,
            request.district,
        )

        return SoilDistrictResponse(**soil_data)

    except SoilLookupError as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(exc),
        )

    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(exc),
        )