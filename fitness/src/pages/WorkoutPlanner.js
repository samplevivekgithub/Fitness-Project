import React, { useState } from 'react';
import { Box, Typography, Stack, Button, MenuItem, TextField } from '@mui/material';
import { exercisesData } from '../data/exercisesData';

const WorkoutPlanner = () => {
  const [goal, setGoal] = useState('');
  const [level, setLevel] = useState('');
  const [days, setDays] = useState('');
  const [plan, setPlan] = useState([]);

  const generatePlan = () => {
    let filtered = exercisesData;

    if (goal === 'weightloss') {
      filtered = exercisesData.filter(e => e.bodyPart === 'legs' || e.bodyPart === 'cardio');
    }
    if (goal === 'musclegain') {
      filtered = exercisesData.filter(e => e.bodyPart !== 'cardio');
    }

    const result = filtered.slice(0, days * 2);
    setPlan(result);
  };

  return (
    <Box p="40px">
      <Typography variant="h4" fontWeight="bold" mb="30px">
        Personalized Workout Planner 🏋️
      </Typography>

      <Stack spacing={3} maxWidth="400px">
        <TextField
          select
          label="Fitness Goal"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
        >
          <MenuItem value="weightloss">Weight Loss</MenuItem>
          <MenuItem value="musclegain">Muscle Gain</MenuItem>
          <MenuItem value="fitness">General Fitness</MenuItem>
        </TextField>

        <TextField
          select
          label="Experience Level"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <MenuItem value="beginner">Beginner</MenuItem>
          <MenuItem value="intermediate">Intermediate</MenuItem>
          <MenuItem value="advanced">Advanced</MenuItem>
        </TextField>

        <TextField
          type="number"
          label="Days per Week"
          value={days}
          onChange={(e) => setDays(e.target.value)}
        />

        <Button
          variant="contained"
          color="error"
          onClick={generatePlan}
        >
          Generate Plan
        </Button>
      </Stack>

      {plan.length > 0 && (
        <Box mt="40px">
          <Typography variant="h5" mb="20px">
            Your Workout Plan 📅
          </Typography>

          {plan.map((ex, index) => (
            <Typography key={ex.id}>
              Day {Math.floor(index / 2) + 1} → {ex.name}
            </Typography>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default WorkoutPlanner;
