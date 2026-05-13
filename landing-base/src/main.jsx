// src/main.jsx (o index.jsx, tu punto de entrada de React)
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { muiTheme } from './config/themeConfig';
import App from './App.jsx';
import './index.css'; // Nuestro Tailwind limpio

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={muiTheme}>
      <CssBaseline /> {/* Normaliza los estilos base de MUI */}
      <App />
    </ThemeProvider>
  </StrictMode>,
);