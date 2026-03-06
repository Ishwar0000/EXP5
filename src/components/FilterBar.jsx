import { Box, TextField, ToggleButton, ToggleButtonGroup, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const FilterBar = ({ search, setSearch, category, setCategory, categories }) => {
  return (
    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center', mb: 3 }}>
      <TextField
        size="small"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
        sx={{ minWidth: 220 }}
      />
      <ToggleButtonGroup
        value={category}
        exclusive
        onChange={(_, val) => val && setCategory(val)}
        size="small"
      >
        <ToggleButton value="All">All</ToggleButton>
        {categories.map((cat) => (
          <ToggleButton key={cat} value={cat}>{cat}</ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
};

export default FilterBar;
