import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import LinkButton from '@/components/ui/Buttons/LinkButton/LinkButton';
import { usePatientsStore } from '@/store/usePatientsStore/usePatientsStore';
import RecentPatient from './RecentPatient';
import EmptyState from '@/components/ui/EmptyState/EmptyState';
import GroupOffIcon from '@mui/icons-material/GroupOff';

const RecentPatients = () => {
  const listPatients = usePatientsStore((state) => state.patientsList);

  const recentPatients = [...listPatients]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 5);

  return (
    <Paper
      variant="outlined"
      sx={{
        height: '500px',
        display: 'flex',
        flexDirection: 'column',
        p: 2,
        borderColor: 'border.default',
        backgroundColor: 'background.default',
        borderRadius: 2,
        boxShadow: 'none',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Typography sx={{ fontWeight: 600, color: 'text.secondary' }}>
            Pacientes Recentes
          </Typography>
        </Box>
        <Box sx={{ display: recentPatients.length > 0 ? 'flex' : 'none' }}>
          <LinkButton href="/pacientes">Ver Todos</LinkButton>
        </Box>
      </Box>
      <Divider />

      <Box>
        {recentPatients.length > 0 ? (
          <>
            {recentPatients.map((patient) => (
              <RecentPatient key={patient.id} patient={patient} />
            ))}
          </>
        ) : (
          <EmptyState
            title="Nenhum paciente recente encontrado"
            icon={
              <GroupOffIcon
                sx={{ fontSize: 36, color: 'text.muted' }}
              />
            }
          />
        )}
      </Box>
    </Paper>
  );
};

export default RecentPatients;
