import { useMemo } from 'react';
import {
  Container, Typography, Box, Table, TableBody, TableCell,
  TableHead, TableRow, Paper, IconButton, Button, Chip, Divider
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQty, clearCart } from '../redux/slices/cartSlice';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);
  const { darkMode } = useAppContext();
  const navigate = useNavigate();

  // useMemo: calculate totals only when cart items change
  const { subtotal, tax, total } = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + tax;
    return { subtotal, tax, total };
  }, [items]);

  if (items.length === 0) {
    return (
      <Container sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h2">🛒</Typography>
        <Typography variant="h5" gutterBottom>Your cart is empty</Typography>
        <Button variant="contained" onClick={() => navigate('/products')} sx={{ mt: 2, borderRadius: 3 }}>
          Browse Products
        </Button>
      </Container>
    );
  }

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>🛒 Your Cart</Typography>
      <Chip label={`${items.length} item(s)`} color="primary" sx={{ mb: 3 }} />

      <Paper elevation={3} sx={{ borderRadius: 3, overflow: 'hidden', bgcolor: darkMode ? '#1e1e2e' : 'white' }}>
        <Table>
          <TableHead sx={{ bgcolor: darkMode ? '#2d2d4e' : '#e3f2fd' }}>
            <TableRow>
              <TableCell><b>Product</b></TableCell>
              <TableCell align="center"><b>Price</b></TableCell>
              <TableCell align="center"><b>Quantity</b></TableCell>
              <TableCell align="center"><b>Subtotal</b></TableCell>
              <TableCell align="center"><b>Remove</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <img src={item.image} alt={item.name} style={{ width: 50, height: 50, borderRadius: 8, objectFit: 'cover' }} />
                    <Typography fontWeight={600}>{item.name}</Typography>
                  </Box>
                </TableCell>
                <TableCell align="center">₹{item.price}</TableCell>
                <TableCell align="center">
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                    <IconButton size="small" onClick={() => dispatch(updateQty({ id: item.id, qty: item.qty - 1 }))}>
                      <RemoveIcon fontSize="small" />
                    </IconButton>
                    <Typography fontWeight={700}>{item.qty}</Typography>
                    <IconButton size="small" onClick={() => dispatch(updateQty({ id: item.id, qty: item.qty + 1 }))}>
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </TableCell>
                <TableCell align="center">₹{item.price * item.qty}</TableCell>
                <TableCell align="center">
                  <IconButton color="error" onClick={() => dispatch(removeItem(item.id))}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      {/* Order Summary */}
      <Box sx={{ maxWidth: 360, ml: 'auto', mt: 3 }}>
        <Paper elevation={3} sx={{ p: 3, borderRadius: 3, bgcolor: darkMode ? '#1e1e2e' : 'white' }}>
          <Typography variant="h6" fontWeight={700} gutterBottom>Order Summary</Typography>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography>Subtotal</Typography><Typography>₹{subtotal}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography>GST (18%)</Typography><Typography>₹{tax}</Typography>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography fontWeight={700} variant="h6">Total</Typography>
            <Typography fontWeight={700} variant="h6" color="primary">₹{total}</Typography>
          </Box>
          <Button fullWidth variant="contained" size="large" startIcon={<ShoppingBagIcon />} sx={{ borderRadius: 3 }}>
            Proceed to Checkout
          </Button>
          <Button fullWidth variant="outlined" color="error" sx={{ mt: 1, borderRadius: 3 }} onClick={() => dispatch(clearCart())}>
            Clear Cart
          </Button>
        </Paper>
      </Box>
    </Container>
  );
};

export default Cart;
