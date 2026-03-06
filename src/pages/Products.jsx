import { useState, useMemo } from 'react';
import { Container, Grid, Typography, Box } from '@mui/material';
import CardComponent from '../components/CardComponent';
import FilterBar from '../components/FilterBar';
import { useAppContext } from '../context/AppContext';

const PRODUCTS = [
  { id: 1, name: 'Wireless Headphones', price: 2499, category: 'Electronics', description: 'Premium sound quality with noise cancellation.', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' },
  { id: 2, name: 'Running Shoes', price: 3299, category: 'Fashion', description: 'Lightweight, breathable, perfect for daily runs.', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' },
  { id: 3, name: 'Mechanical Keyboard', price: 4599, category: 'Electronics', description: 'RGB backlit keyboard for gaming and work.', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400' },
  { id: 4, name: 'Yoga Mat', price: 799, category: 'Sports', description: 'Non-slip, eco-friendly yoga mat for all levels.', image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400' },
  { id: 5, name: 'Backpack', price: 1899, category: 'Fashion', description: 'Water-resistant 30L backpack for travel & college.', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400' },
  { id: 6, name: 'Smart Watch', price: 6999, category: 'Electronics', description: 'Track health, fitness and notifications.', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
  { id: 7, name: 'Coffee Maker', price: 3499, category: 'Kitchen', description: 'Brew perfect espresso every morning.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400' },
  { id: 8, name: 'Notebook Set', price: 299, category: 'Stationery', description: 'Premium ruled notebooks, pack of 3.', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400' },
];

const CATEGORIES = ['Electronics', 'Fashion', 'Sports', 'Kitchen', 'Stationery'];

const Products = () => {
  const { darkMode } = useAppContext();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  // useMemo: recompute filtered list only when search/category changes
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category;
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        🛒 Products
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        {filteredProducts.length} products found
      </Typography>

      <FilterBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        categories={CATEGORIES}
      />

      <Grid container spacing={3}>
        {filteredProducts.map((product) => (
          <Grid item xs={12} sm={6} md={3} key={product.id}>
            <CardComponent product={product} />
          </Grid>
        ))}
        {filteredProducts.length === 0 && (
          <Box sx={{ width: '100%', textAlign: 'center', py: 6 }}>
            <Typography variant="h6" color="text.secondary">No products found 😕</Typography>
          </Box>
        )}
      </Grid>
    </Container>
  );
};

export default Products;
