import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';
import ExercisesPage from './pages/ExercisesPage';


import './App.css';

import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import WorkoutPlanner from './pages/WorkoutPlanner';
import Favorites from './pages/Favorites';
import BMICalculator from './pages/BMICalculator';
import ExerciseDetail from './pages/ExerciseDetail';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import { ThemeContext } from './context/ThemeContext';

const App = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <Box
      sx={{
        width: { xl: '1488px', xs: '100%' },
        m: 'auto',
        minHeight: '100vh',
        bgcolor: darkMode ? '#121212' : '#FFFAFB',
        color: darkMode ? '#ffffff' : '#000000'
      }}
    >
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/planner" element={<WorkoutPlanner />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/bmi" element={<BMICalculator />} />
        <Route path="/exercise/:id" element={<ExerciseDetail />} />
        <Route path="/exercises" element={<ExercisesPage />} />

      </Routes>

      <Footer />
    </Box>
  );
};

export default App;
