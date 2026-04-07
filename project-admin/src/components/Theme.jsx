import { createTheme } from '@mui/material/styles';

const getDesignTokens = (mode) => ({
  palette: {
    mode,
    background: {
      default: mode === 'light' ? '#f8f4f4' : '#121212',
      paper: mode === 'light' ? '#f6f7f9' : '#1c1c1c',
    },
    text: {
      primary: mode === 'light' ? '#000000' : '#ffffff',
    },
  },
  customShadows: {
    z1: '0px 2px 8px rgba(0, 0, 0, 0.1)' // Here you define the z1 shadow
  }
});


const getTheme = (mode) => createTheme(getDesignTokens(mode));

export default getTheme;
