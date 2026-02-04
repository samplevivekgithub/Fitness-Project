import React from 'react';
import { useParams } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { exercisesData } from '../data/exercisesData';

const ExerciseDetail = () => {
  const { id } = useParams();

  const exercise = exercisesData.find(
    (item) => item.id === Number(id)
  );

  if (!exercise) {
    return (
      <Typography variant="h5" textAlign="center">
        Exercise not found
      </Typography>
    );
  }

  return (
    <Box p="20px">
      <Typography variant="h3" fontWeight="bold">
        {exercise.name.toUpperCase()}
      </Typography>

      <img
        src={exercise.gifUrl}
        alt={exercise.name}
        style={{ width: '400px', marginTop: '20px' }}
      />

      <Typography mt="20px">
        <strong>Body Part:</strong> {exercise.bodyPart}
      </Typography>
      <Typography>
        <strong>Target:</strong> {exercise.target}
      </Typography>
      <Typography>
        <strong>Equipment:</strong> {exercise.equipment}
      </Typography>
    </Box>
  );
};

export default ExerciseDetail;
