import React, { useState, useEffect } from 'react';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Autocomplete from '@mui/material/Autocomplete';
import postservice from "../../service/PostService";
import SearchIcon from '@mui/icons-material/Search';

export default function FreeSolo() {
  const [post, setPost] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await postservice.getAll();
        setPost(result.data.data);
      } catch (error) {
        // Handle error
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
        options={post.map((option) => ({ title: option.title, slug: option.slug, id: option.id  }))} // Map both name and slug for each option
        getOptionLabel={(option) => option.title} // Display the name in the autocomplete
        renderInput={(params) => (
          <div style={{ position: 'relative' }}>
            <TextField
              {...params}
              label="Tìm kiếm"
              InputLabelProps={{
                style: { paddingLeft: 30 }
              }}
              InputProps={{
                ...params.InputProps,
                type: 'search',
                style: { borderRadius: '10px', paddingLeft: 30 }
              }} />
            <SearchIcon style={{ position: 'absolute', left: 8, top: 14 }} />
          </div>
        )}
        onInputChange={(event, value, reason) => {
        }}
        onChange={(event, value) => {
          if (value) {
            window.location.href = `post/update/${value.id}`;
          }
        }}
      />
    </Stack>
  );
}
