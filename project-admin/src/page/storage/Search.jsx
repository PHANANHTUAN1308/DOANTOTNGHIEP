import React, { useState, useEffect } from 'react';
import { TextField, Stack, Autocomplete, InputAdornment, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import storageservice from '../../service/StorageService';

export default function FreeSolo() {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await storageservice.getAll();
        setProduct(result.data.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <Stack spacing={2} sx={{ width: "auto" }}>
      <Autocomplete
        freeSolo
        id="free-solo-2-demo"
        disableClearable
        options={product.map((option) => ({ name: option.name, slug: option.slug, id: option.id  }))}
        getOptionLabel={(option) => option.name}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="outlined"
            placeholder="Search storage"
            InputProps={{
              ...params.InputProps,
              type: 'search',
              startAdornment: (
                <InputAdornment position="start">
                  <IconButton edge="start">
                    <SearchIcon />
                  </IconButton>
                </InputAdornment>
              ),
              sx: { paddingLeft: 3, borderRadius: 2, boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }
            }}
          />
        )}
        onInputChange={(event, value, reason) => {}}
        onChange={(event, value) => {
          if (value) {
            window.location.href = `storage/update/${value.id}`;
          }
        }}
      />
    </Stack>
  );
}
