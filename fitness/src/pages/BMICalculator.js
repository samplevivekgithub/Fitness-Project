import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Stack } from '@mui/material';

const BMICalculator = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState(null);

  const calculateBMI = () => {
    if (!height || !weight) return;

    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);

    let category = '';
    let suggestion = '';

    if (bmi < 18.5) {
      category = 'Underweight';
      suggestion = 'Focus on strength training and nutrition.';
    } else if (bmi < 24.9) {
      category = 'Normal';
      suggestion = 'Maintain balanced workouts and diet.';
    } else if (bmi < 29.9) {
      category = 'Overweight';
      suggestion = 'Include cardio and calorie control.';
    } else {
      category = 'Obese';
      suggestion = 'Start with low-impact cardio and consistency.';
    }

    setResult({ bmi, category, suggestion });
  };

  return (
    <Box p="40px">
      <Typography variant="h4" fontWeight="bold" mb="30px">
        BMI & Health Analyzer 🧮
      </Typography>

      <Stack spacing={3} maxWidth="400px">
        <TextField
          label="Height (cm)"
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />

        <TextField
          label="Weight (kg)"
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <Button
          variant="contained"
          color="error"
          onClick={calculateBMI}
        >
          Calculate BMI
        </Button>
      </Stack>

      {result && (
        <Box mt="40px">
          <Typography variant="h6">
            BMI: <strong>{result.bmi}</strong>
          </Typography>
          <Typography>
            Category: <strong>{result.category}</strong>
          </Typography>
          <Typography mt="10px" color="gray">
            {result.suggestion}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default BMICalculator;
