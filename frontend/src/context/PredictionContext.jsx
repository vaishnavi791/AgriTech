import React, { createContext, useState, useCallback } from 'react';

export const PredictionContext = createContext(null);

export const PredictionProvider = ({ children }) => {
  const [cropResult, setCropResult] = useState(null);
  const [diseaseResult, setDiseaseResult] = useState(null);

  const resetPredictions = useCallback(() => {
    setCropResult(null);
    setDiseaseResult(null);
  }, []);

  const value = {
    cropResult,
    setCropResult,
    diseaseResult,
    setDiseaseResult,
    resetPredictions,
  };

  return (
    <PredictionContext.Provider value={value}>
      {children}
    </PredictionContext.Provider>
  );
};

