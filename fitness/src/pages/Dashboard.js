import React from 'react';
import { Box, Stack, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <Box p="40px">
      <Typography variant="h4" fontWeight="bold" mb="20px">
        Welcome to Smart Fitness Dashboard 💪
      </Typography>

      <Typography color="gray" mb="40px">
        Choose what you want to do today
      </Typography>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
        <Button variant="contained" color="error" component={Link} to="/planner">
          Workout Planner
        </Button>

        <Button variant="contained" color="secondary" component={Link} to="/bmi">
          BMI Calculator
        </Button>

        <Button variant="contained" color="success" component={Link} to="/favorites">
          Favorite Exercises
        </Button>
      </Stack>
    </Box>
  );
};

export default Dashboard;
