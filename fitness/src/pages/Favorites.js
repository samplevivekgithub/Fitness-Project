import React, { useEffect, useState } from 'react';
import { Box, Typography, Stack } from '@mui/material';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(data);
  }, []);

  return (
    <Box p="40px">
      <Typography variant="h4" mb="30px">
        ❤️ Favorite Exercises
      </Typography>

      {favorites.length === 0 ? (
        <Typography>No favorites added yet.</Typography>
      ) : (
        <Stack direction="row" flexWrap="wrap" gap="40px">
          {favorites.map((ex) => (
            <Box key={ex.id} className="exercise-card">
              <img src={ex.gifUrl} alt={ex.name} />
              <Typography fontWeight="bold" p="10px">
                {ex.name.toUpperCase()}
              </Typography>
            </Box>
          ))}
        </Stack>
      )}
    </Box>
  );
};

export default Favorites;
