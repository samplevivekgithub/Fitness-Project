import React from 'react';
import { Box, Typography, Stack, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const HeroBanner = () => {
  return (
    <Box
      sx={{
        mt: { lg: '120px', xs: '60px' },
        px: '20px',
        textAlign: 'center'
      }}
    >
      {/* Title */}
      <Typography
        color="#FF2625"
        fontWeight="600"
        fontSize="26px"
      >
        Smart Fitness Companion
      </Typography>

      <Typography
        fontWeight={700}
        sx={{ fontSize: { lg: '48px', xs: '34px' } }}
        mt="20px"
      >
        Train Smarter, <br /> Stay Healthier 💪
      </Typography>

      <Typography
        fontSize="18px"
        color="gray"
        mt="20px"
        maxWidth="600px"
        mx="auto"
      >
        A complete offline fitness platform that helps you plan workouts,
        track progress, calculate BMI, and manage your favorite exercises.
      </Typography>

      {/* Action Buttons */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        justifyContent="center"
        mt="30px"
      >
        <Button
          component={Link}
          to="/dashboard"
          variant="contained"
          color="error"
        >
          Go to Dashboard
        </Button>

        <Button
          component={Link}
          to="/exercises"
          variant="outlined"
          color="error"
        >
          Explore Exercises
        </Button>
      </Stack>

      {/* Feature Highlights */}
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={4}
        justifyContent="center"
        mt="60px"
      >
        <FeatureCard
          title="🏋️ Workout Planner"
          desc="Personalized plans based on your goal and level"
        />
        <FeatureCard
          title="🧮 BMI Analyzer"
          desc="Understand your health with instant BMI calculation"
        />
        <FeatureCard
          title="❤️ Favorites"
          desc="Save and revisit exercises you love"
        />
       
      </Stack>
    </Box>
  );
};

const FeatureCard = ({ title, desc }) => (
  <Box
    sx={{
      width: '260px',
      p: '20px',
      borderRadius: '12px',
      backgroundColor: '#fff',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
    }}
  >
    <Typography fontWeight="bold" fontSize="18px" mb="10px">
      {title}
    </Typography>
    <Typography color="gray" fontSize="14px">
      {desc}
    </Typography>
  </Box>
);

export default HeroBanner;
