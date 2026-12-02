import { Box, Typography } from '@mui/material';
import React from 'react';

const EmptyState = ({ icon, title }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
        mt: 6,
      }}
    >
      <Box>{icon}</Box>
      <Typography sx={{ color: 'text.muted' }}>{title} </Typography>
    </Box>
  );
};

export default EmptyState;
