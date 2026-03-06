import { Box, Typography } from '@mui/material';
import { useAppContext } from '../context/AppContext';

const Footer = () => {
  const { darkMode, user } = useAppContext();
  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        py: 2,
        textAlign: 'center',
        bgcolor: darkMode ? '#1a1a2e' : '#1976d2',
        color: 'white',
      }}
    >
      <Typography variant="body2">
        © 2026 ShopZone · Experiment 5 · {user.uid}
      </Typography>
    </Box>
  );
};

export default Footer;
