import { useMemo } from 'react';
import { Container, Grid, Paper, Typography, Box, Table, TableBody, TableCell, TableHead, TableRow, Chip } from '@mui/material';
import { useSelector } from 'react-redux';
import { useAppContext } from '../context/AppContext';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AssessmentIcon from '@mui/icons-material/Assessment';

const SALES_DATA = [
  { month: 'Oct', sales: 45000, orders: 32 },
  { month: 'Nov', sales: 62000, orders: 47 },
  { month: 'Dec', sales: 89000, orders: 65 },
  { month: 'Jan', sales: 71000, orders: 54 },
  { month: 'Feb', sales: 95000, orders: 78 },
  { month: 'Mar', sales: 110000, orders: 92 },
];

const Reports = () => {
  const { items } = useSelector((state) => state.cart);
  const { darkMode, user } = useAppContext();

  // useMemo: derive summary report data
  const reportSummary = useMemo(() => {
    const totalSales = SALES_DATA.reduce((sum, d) => sum + d.sales, 0);
    const totalOrders = SALES_DATA.reduce((sum, d) => sum + d.orders, 0);
    const avgOrderValue = Math.round(totalSales / totalOrders);
    const bestMonth = SALES_DATA.reduce((best, d) => (d.sales > best.sales ? d : best), SALES_DATA[0]);
    const cartRevenuePotential = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    return { totalSales, totalOrders, avgOrderValue, bestMonth, cartRevenuePotential };
  }, [items]);

  const maxSales = Math.max(...SALES_DATA.map((d) => d.sales));

  return (
    <Container sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
        <AssessmentIcon color="primary" sx={{ fontSize: 36 }} />
        <Typography variant="h4" fontWeight={700}>Reports & Insights</Typography>
      </Box>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Business report for {user.name} · {new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mt: 1 }}>
        {[
          { label: 'Total Revenue', value: `₹${(reportSummary.totalSales / 1000).toFixed(0)}K`, icon: '💵', color: '#1976d2' },
          { label: 'Total Orders', value: reportSummary.totalOrders, icon: '📋', color: '#2e7d32' },
          { label: 'Avg Order Value', value: `₹${reportSummary.avgOrderValue}`, icon: '📈', color: '#ed6c02' },
          { label: 'Best Month', value: reportSummary.bestMonth.month, icon: '🏆', color: '#9c27b0' },
        ].map((card) => (
          <Grid item xs={12} sm={6} md={3} key={card.label}>
            <Paper elevation={3} sx={{ p: 3, borderRadius: 3, bgcolor: darkMode ? '#1e1e2e' : 'white', borderTop: `4px solid ${card.color}` }}>
              <Typography variant="h3">{card.icon}</Typography>
              <Typography variant="h4" fontWeight={700} sx={{ color: card.color }}>{card.value}</Typography>
              <Typography variant="body2" color="text.secondary">{card.label}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Monthly Bar Chart (CSS-based) */}
      <Paper elevation={3} sx={{ mt: 4, p: 3, borderRadius: 3, bgcolor: darkMode ? '#1e1e2e' : 'white' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          <TrendingUpIcon color="primary" />
          <Typography variant="h6" fontWeight={700}>Monthly Sales Trend</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 160 }}>
          {SALES_DATA.map((d) => {
            const heightPercent = Math.round((d.sales / maxSales) * 100);
            return (
              <Box key={d.month} sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
                <Typography variant="caption" fontWeight={600} color="primary">
                  ₹{(d.sales / 1000).toFixed(0)}K
                </Typography>
                <Box
                  sx={{
                    width: '100%',
                    height: `${heightPercent}%`,
                    bgcolor: d.month === reportSummary.bestMonth.month ? '#9c27b0' : '#1976d2',
                    borderRadius: '6px 6px 0 0',
                    transition: 'height 0.4s ease',
                    minHeight: 8,
                  }}
                />
                <Typography variant="caption" fontWeight={600}>{d.month}</Typography>
              </Box>
            );
          })}
        </Box>
      </Paper>

      {/* Detailed Table */}
      <Paper elevation={3} sx={{ mt: 4, borderRadius: 3, overflow: 'hidden', bgcolor: darkMode ? '#1e1e2e' : 'white' }}>
        <Box sx={{ p: 2, bgcolor: darkMode ? '#2d2d4e' : '#e3f2fd' }}>
          <Typography variant="h6" fontWeight={700}>Monthly Breakdown</Typography>
        </Box>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>Month</b></TableCell>
              <TableCell align="right"><b>Sales</b></TableCell>
              <TableCell align="right"><b>Orders</b></TableCell>
              <TableCell align="right"><b>Avg/Order</b></TableCell>
              <TableCell align="center"><b>Performance</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {SALES_DATA.map((d, idx) => {
              const prev = SALES_DATA[idx - 1];
              const growth = prev ? Math.round(((d.sales - prev.sales) / prev.sales) * 100) : null;
              return (
                <TableRow key={d.month}>
                  <TableCell fontWeight={600}>{d.month} 2025</TableCell>
                  <TableCell align="right">₹{d.sales.toLocaleString()}</TableCell>
                  <TableCell align="right">{d.orders}</TableCell>
                  <TableCell align="right">₹{Math.round(d.sales / d.orders).toLocaleString()}</TableCell>
                  <TableCell align="center">
                    {growth !== null ? (
                      <Chip
                        label={`${growth > 0 ? '+' : ''}${growth}%`}
                        size="small"
                        color={growth >= 0 ? 'success' : 'error'}
                      />
                    ) : (
                      <Chip label="Baseline" size="small" color="default" />
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Paper>

      {/* Current Cart Revenue Potential */}
      {reportSummary.cartRevenuePotential > 0 && (
        <Paper elevation={3} sx={{ mt: 3, p: 3, borderRadius: 3, bgcolor: darkMode ? '#1e1e2e' : '#f3e5f5', border: '1px solid #9c27b0' }}>
          <Typography variant="h6" fontWeight={700} color="secondary">
            🛒 Live Cart Revenue Potential: ₹{reportSummary.cartRevenuePotential.toLocaleString()}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            This is derived from your current Redux cart state using useMemo
          </Typography>
        </Paper>
      )}
    </Container>
  );
};

export default Reports;
