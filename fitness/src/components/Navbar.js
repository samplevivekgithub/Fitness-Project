import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Stack, Switch } from '@mui/material';

import Logo from '../assets/images/Logo.png';
import { ThemeContext } from '../context/ThemeContext';

const Navbar = () => {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const location = useLocation();

  const getStyle = (path) => ({
    textDecoration: 'none',
    fontWeight: location.pathname === path ? 'bold' : 'normal',
    color:
      location.pathname === path
        ? '#FF2625'
        : darkMode
        ? '#ffffff'
        : '#3A1212'
  });

  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      px="20px"
      mt={{ sm: '32px', xs: '20px' }}
      gap={{ sm: '122px', xs: '40px' }}
    >
      {/* Logo */}
      <Link to="/">
        <img
          src={Logo}
          alt="Fitness Logo"
          style={{ width: '48px', height: '48px' }}
        />
      </Link>

      {/* Navigation Links */}
      <Stack direction="row" gap="40px" fontSize="20px" alignItems="center">
        <Link to="/" style={getStyle('/')}>
          Home
        </Link>

        <Link to="/dashboard" style={getStyle('/dashboard')}>
          Dashboard
        </Link>

        <Link to="/exercises" style={getStyle('/exercises')}>
          Exercises
        </Link>

        {/* Dark Mode Toggle */}
        <Switch
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
        />
      </Stack>
    </Stack>
  );
};

export default Navbar;
