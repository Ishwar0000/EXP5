import { Box, Typography, Button, Container, Grid, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useSelector } from 'react-redux';

const Home = () => {
  const { darkMode, user } = useAppContext();
  const cartCount = useSelector((state) => state.cart.items.length);
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: darkMode
            ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
            : 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
          color: 'white',
          py: 10,
          textAlign: 'center',
        }}
      >
        <Container>
          <Typography variant="h2" fontWeight={800} gutterBottom>
            Welcome to ShopZone 🛍️
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Hi {user.name}! Discover amazing products with seamless shopping experience.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button variant="contained" size="large" color="secondary" onClick={() => navigate('/products')} sx={{ borderRadius: 3 }}>
              Shop Now
            </Button>
            <Button variant="outlined" size="large" sx={{ color: 'white', borderColor: 'white', borderRadius: 3 }} onClick={() => navigate('/cart')}>
              View Cart ({cartCount})
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Stats Section */}
      <Container sx={{ py: 6 }}>
        <Grid container spacing={3}>
          {[
            { label: 'Products', value: '50+', icon: '📦' },
            { label: 'Categories', value: '5', icon: '🏷️' },
            { label: 'Happy Customers', value: '1K+', icon: '😊' },
            { label: 'Fast Delivery', value: '24h', icon: '🚀' },
          ].map((stat) => (
            <Grid item xs={12} sm={6} md={3} key={stat.label}>
              <Paper
                elevation={3}
                sx={{
                  p: 3,
                  textAlign: 'center',
                  borderRadius: 3,
                  bgcolor: darkMode ? '#1e1e2e' : 'white',
                  transition: 'transform 0.2s',
                  '&:hover': { transform: 'scale(1.05)' },
                }}
              >
                <Typography variant="h3">{stat.icon}</Typography>
                <Typography variant="h4" fontWeight={700} color="primary">{stat.value}</Typography>
                <Typography variant="body1" color="text.secondary">{stat.label}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Quick Navigation */}
        <Box sx={{ mt: 6, textAlign: 'center' }}>
          <Typography variant="h4" fontWeight={700} gutterBottom>Explore</Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', mt: 2 }}>
            {[
              { label: 'Products', path: '/products', color: 'primary' },
              { label: 'Analytics', path: '/analytics', color: 'success' },
              { label: 'Reports', path: '/reports', color: 'secondary' },
              { label: 'Cart', path: '/cart', color: 'warning' },
            ].map((btn) => (
              <Button key={btn.label} variant="outlined" color={btn.color} size="large" onClick={() => navigate(btn.path)} sx={{ borderRadius: 3, px: 4 }}>
                {btn.label}
              </Button>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;
