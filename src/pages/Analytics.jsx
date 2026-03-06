import { useMemo } from 'react';
import { Container, Grid, Paper, Typography, Box, LinearProgress } from '@mui/material';
import { useSelector } from 'react-redux';
import { useAppContext } from '../context/AppContext';

const Analytics = () => {
  const { items } = useSelector((state) => state.cart);
  const { darkMode, user } = useAppContext();

  // useMemo: compute cart analytics
  const analytics = useMemo(() => {
    const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
    const totalValue = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const avgPrice = items.length > 0 ? Math.round(totalValue / items.length) : 0;
    const mostExpensive = items.reduce((max, i) => (i.price > (max?.price || 0) ? i : max), null);
    return { totalItems, totalValue, avgPrice, mostExpensive };
  }, [items]);

  const stats = [
    { label: 'Total Items in Cart', value: analytics.totalItems, icon: '📦', color: '#1976d2' },
    { label: 'Cart Value', value: `₹${analytics.totalValue}`, icon: '💰', color: '#2e7d32' },
    { label: 'Avg Price / Product', value: `₹${analytics.avgPrice}`, icon: '📊', color: '#ed6c02' },
    { label: 'Unique Products', value: items.length, icon: '🎯', color: '#9c27b0' },
  ];

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>📊 Analytics</Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Overview for {user.name} ({user.uid})
      </Typography>

      <Grid container spacing={3} sx={{ mt: 1 }}>
        {stats.map((stat) => (
          <Grid item xs={12} sm={6} md={3} key={stat.label}>
            <Paper elevation={3} sx={{ p: 3, borderRadius: 3, bgcolor: darkMode ? '#1e1e2e' : 'white', borderLeft: `4px solid ${stat.color}` }}>
              <Typography variant="h3">{stat.icon}</Typography>
              <Typography variant="h4" fontWeight={700} sx={{ color: stat.color }}>{stat.value}</Typography>
              <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Cart Breakdown */}
      <Paper elevation={3} sx={{ mt: 4, p: 3, borderRadius: 3, bgcolor: darkMode ? '#1e1e2e' : 'white' }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>Cart Breakdown</Typography>
        {items.length === 0 ? (
          <Typography color="text.secondary">No items in cart yet. Add some products to see analytics!</Typography>
        ) : (
          items.map((item) => {
            const percent = Math.round((item.price * item.qty / analytics.totalValue) * 100);
            return (
              <Box key={item.id} sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2" fontWeight={600}>{item.name} × {item.qty}</Typography>
                  <Typography variant="body2">₹{item.price * item.qty} ({percent}%)</Typography>
                </Box>
                <LinearProgress variant="determinate" value={percent} sx={{ borderRadius: 2, height: 8 }} />
              </Box>
            );
          })
        )}
      </Paper>
    </Container>
  );
};

export default Analytics;
