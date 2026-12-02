'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header/Header';
import Sidebar from '@/components/layout/Sidebar/Sidebar';
import { Box, Drawer, useMediaQuery, useTheme } from '@mui/material';

export default function PrivateLayoutContent({ children }) {
  const [openMenu, setOpenMenu] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 8fr',
        minHeight: '100vh',
      }}
    >
      {!isMobile && <Sidebar />}

      <Box
        sx={{
          p: 2,
          minWidth: 0,
          width: '100%',
          minHeight: '100vh',
          boxSizing: 'border-box',
          backgroundColor: 'background.paper',
        }}
      >
        <Header isMobile={isMobile} setOpenMenu={setOpenMenu} />
        {children}
      </Box>

      <Drawer anchor="left" open={openMenu} onClose={() => setOpenMenu(false)}>
        <Box>
          <Sidebar />
        </Box>
      </Drawer>
    </Box>
  );
}
