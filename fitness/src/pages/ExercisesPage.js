import React, { useState, useEffect } from 'react';
import { Box, Typography, TextField, Stack, Button } from '@mui/material';

import Exercises from '../components/Exercises';
import { exercisesData } from '../data/exercisesData';
import { fitnessGuidance } from '../data/fitnessGuidance';
import FitnessLevelGuide from '../components/FitnessLevelGuide';

const ExercisesPage = () => {
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState(null);
  const [exercises, setExercises] = useState(exercisesData);

  /* 🔹 Apply level + search filtering together */
  useEffect(() => {
    let filtered = exercisesData;

    if (level) {
      filtered = filtered.filter((ex) => ex.level === level);
    }

    if (search) {
      filtered = filtered.filter(
        (ex) =>
          ex.name.toLowerCase().includes(search) ||
          ex.bodyPart.toLowerCase().includes(search) ||
          ex.target.toLowerCase().includes(search)
      );
    }

    setExercises(filtered);
  }, [level, search]);

  return (
    <Box p="20px">
      <Typography variant="h4" mb="10px">
        All Exercises 💪
      </Typography>

      <Typography color="gray" mb="20px">
        Select your fitness level and explore exercises tailored to your goals
      </Typography>

      {/* 🔹 Fitness Level Buttons */}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mb="30px">
        <Button
          variant={level === 'beginner' ? 'contained' : 'outlined'}
          color="error"
          onClick={() => setLevel('beginner')}
        >
          Beginner
        </Button>

        <Button
          variant={level === 'intermediate' ? 'contained' : 'outlined'}
          color="error"
          onClick={() => setLevel('intermediate')}
        >
          Intermediate
        </Button>

        <Button
          variant={level === 'advanced' ? 'contained' : 'outlined'}
          color="error"
          onClick={() => setLevel('advanced')}
        >
          Advanced
        </Button>

        {/* Optional reset */}
        <Button
          variant="text"
          onClick={() => setLevel(null)}
        >
          Clear Level
        </Button>
      </Stack>

      {/* 🔹 Fitness Guidance Section */}
      <FitnessLevelGuide data={fitnessGuidance[level]} />

      {/* 🔹 Search Bar */}
      <TextField
        fullWidth
        placeholder="Search exercises (chest, legs, abs...)"
        value={search}
        onChange={(e) => setSearch(e.target.value.toLowerCase())}
        sx={{ my: '30px' }}
      />

      {/* 🔹 Exercises List */}
      <Exercises
        exercises={exercises}
        setExercises={setExercises}
        bodyPart="all"
      />
    </Box>
  );
};

export default ExercisesPage;
