import React from 'react';
import { Box, Stack, Typography } from '@mui/material';
import Logo from '../assets/images/Logo.png';

const Footer = () => {
  return (
    <Box mt="80px" bgcolor="#FFF3F4">
      <Stack
        gap="20px"
        alignItems="center"
        px="40px"
        pt="24px"
      >
        <img
          src={Logo}
          alt="logo"
          style={{ width: '200px' }}
        />

        <Typography
          variant="h6"
          color="#3A1212"
          textAlign="center"
        >
          Made with ❤️ by Vivekanand <br />
          Fitness App 
        </Typography>
      </Stack>
    </Box>
  );
};

export default Footer;
