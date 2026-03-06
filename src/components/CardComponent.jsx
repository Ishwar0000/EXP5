import { Card, CardContent, CardMedia, CardActions, Typography, Button, Chip } from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/slices/cartSlice';

const CardComponent = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3, boxShadow: 3, transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 } }}>
      <CardMedia
        component="img"
        height="180"
        image={product.image}
        alt={product.name}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Chip label={product.category} size="small" color="primary" sx={{ mb: 1 }} />
        <Typography variant="h6" fontWeight={600}>{product.name}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{product.description}</Typography>
        <Typography variant="h6" color="primary" sx={{ mt: 1 }}>₹{product.price}</Typography>
      </CardContent>
      <CardActions>
        <Button
          fullWidth
          variant="contained"
          startIcon={<AddShoppingCartIcon />}
          onClick={() => dispatch(addItem({ id: product.id, name: product.name, price: product.price, image: product.image }))}
        >
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
};

export default CardComponent;
