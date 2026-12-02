'use client';

import { formatFullDate } from '@/helpers/dateHelper';
import { useAuthStore } from '@/store/useAuthStore';
import {
  Avatar,
  Box,
  Button,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import { getAvatarInitial } from '@/helpers/userHelper';
import MenuIcon from '@mui/icons-material/Menu';

export default function Header({ setOpenMenu }) {
  const today = formatFullDate();
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const theme = useTheme();
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleLogout = () => {
    logout();
    // Remove o cookie que o middleware verifica
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';

    router.push('/login');
  };

  const userNameAvatar = getAvatarInitial(user?.name);

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        // gap: 1,
        borderBottom: '1px solid',
        borderColor: 'divider',
        padding: 1,
      }}
    >
      <Typography sx={{ color: 'text.secondary' }}>
        Seja bem vindo(a): {user?.name}
      </Typography>
      <Stack
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box sx={{ display: isMobile ? 'none' : 'flex' }}>
          <Typography variant="body2" sx={{ color: 'text.muted', mr: 2 }}>
            {today}
          </Typography>
        </Box>
        <Box
          sx={{
            display: isMobile ? 'none' : 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            borderLeft: '1px solid',
            borderColor: 'divider',
            padding: 1,
          }}
        >
          {user?.name && (
            <Avatar sx={{ bgcolor: 'primary.main' }}>{userNameAvatar}</Avatar>
          )}
        </Box>

        <Box>
          {isTablet && (
            <IconButton onClick={() => setOpenMenu(true)}>
              <MenuIcon sx={{ color: 'primary.main' }} />
            </IconButton>
          )}
        </Box>
        <Button onClick={handleLogout}>
          <ExitToAppIcon sx={{ fontSize: 30 }} />
        </Button>
      </Stack>
    </Box>
  );
}
