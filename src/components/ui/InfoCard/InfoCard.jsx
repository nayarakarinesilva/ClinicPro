import { Box, Paper, Typography } from '@mui/material';
import React from 'react';

const InfoCard = ({
  icon,
  bgColor,
  color,
  title,
  subtitle,
  value,
  height = '130px',
}) => {
  return (
    <Paper
      variant="outlined"
      sx={{
        height: height,
        display: 'flex',
        flexDirection: 'row',
        p: 2,
        gap: 2,
        borderColor: 'border.default',
        backgroundColor: 'background.default',
        borderRadius: 2,
        boxShadow: 'none',
      }}
    >
      <Box
        sx={{
          backgroundColor: bgColor,
          color: color,
          width: '40px',
          height: '40px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography
          sx={{
            textTransform: 'uppercase',
            color: 'text.muted',
            fontWeight: 600,
            fontSize: { md: '14px', lg: '16px' },
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            textTransform: 'uppercase',
            color: 'text.primary',
            fontWeight: 600,
            fontSize: { xs: '22px', sm: '24px' },
          }}
        >
          {value}
        </Typography>
        <Typography
          sx={{
            fontSize: '14px',
            color: 'text.muted',
          }}
        >
          {subtitle}
        </Typography>
      </Box>
    </Paper>
  );
};

export default InfoCard;
