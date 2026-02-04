import React from 'react';
import { Box, Typography } from '@mui/material';
import { weeklyRoutines } from '../data/weeklyRoutines';

const FitnessLevelGuide = ({ data }) => {
  if (!data) return null;

  return (
    <Box
      mt="40px"
      p="30px"
      sx={{
        backgroundColor: '#fff',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
      }}
    >
      <Typography variant="h5" fontWeight="bold" mb="10px">
        {data.title}
      </Typography>

      <Typography color="gray" mb="25px">
        {data.description}
      </Typography>

      <Section title="Training Approach" items={data.training} />
      <Section title="Recommended Exercise Types" items={data.exercises} />
      <Section title="Nutrition & Recovery Guidance" items={data.nutrition} />

      {/* 🔹 Weekly Routine Section */}
      {data.level && weeklyRoutines[data.level] && (
        <Box mt="30px">
          <Typography fontWeight="bold" mb="10px">
            Sample Weekly Routine
          </Typography>
          <ul>
            {weeklyRoutines[data.level].map((day, index) => (
              <li key={index}>
                <Typography>{day}</Typography>
              </li>
            ))}
          </ul>
        </Box>
      )}
    </Box>
  );
};

const Section = ({ title, items }) => (
  <Box mb="25px">
    <Typography fontWeight="bold" mb="8px">
      {title}
    </Typography>
    <ul>
      {items.map((item, index) => (
        <li key={index}>
          <Typography>{item}</Typography>
        </li>
      ))}
    </ul>
  </Box>
);

export default FitnessLevelGuide;
