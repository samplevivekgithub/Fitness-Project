import React from 'react';
import { Box, Stack, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const Exercises = ({ exercises }) => {

  const addToFavorites = (exercise) => {
    const existing = JSON.parse(localStorage.getItem('favorites')) || [];

    if (!existing.find((e) => e.id === exercise.id)) {
      localStorage.setItem(
        'favorites',
        JSON.stringify([...existing, exercise])
      );
    }
  };

  if (!exercises || exercises.length === 0) {
    return (
      <Typography textAlign="center" mt="40px">
        No exercises found.
      </Typography>
    );
  }

  return (
    <Box mt="40px" p="20px">
      <Typography variant="h4" mb="30px">
        Exercises
      </Typography>

      <Stack direction="row" flexWrap="wrap" gap="40px" justifyContent="center">
        {exercises.map((exercise) => (
          <Box
            key={exercise.id}
            className="exercise-card"
            sx={{ cursor: 'pointer' }}
          >
            {/* Clickable image → Exercise Detail */}
            <Link to={`/exercise/${exercise.id}`}>
              <img
                src={exercise.imageUrl}
                alt={exercise.name}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '250px',
                  objectFit: 'cover',
                  borderRadius: '8px'
                }}
              />
            </Link>

            <Typography fontWeight="bold" p="10px" textTransform="uppercase">
              {exercise.name}
            </Typography>

            {/* Difficulty Badge */}
            <Typography
              fontSize="14px"
              color="gray"
              px="10px"
            >
              Level: {exercise.level}
            </Typography>

            <Button
              variant="outlined"
              color="error"
              sx={{ m: '10px' }}
              onClick={() => addToFavorites(exercise)}
            >
              ❤️ Add to Favorites
            </Button>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default Exercises;
