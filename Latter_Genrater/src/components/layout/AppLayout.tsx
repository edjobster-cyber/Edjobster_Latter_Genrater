import React from 'react';
import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import TopNav from './TopNav';
import theme from '@/theme/muiTheme';
import { tools } from '@/data/tools';
import usePageSEO from '@/hooks/usePageSEO';

const AppLayout: React.FC = () => {
  const location = useLocation();
  
  // Update SEO metadata on route change (client-side)
  usePageSEO();
  
  const token = localStorage.getItem('access_token') || localStorage.getItem('access');

  const isToolGeneratorRoute = tools.some(t => t.route === location.pathname);
  const isPublicRoute =
    location.pathname === '/' ||
    location.pathname === '/tools' ||
    location.pathname === '/signin' ||
    (location.pathname.startsWith('/tools/') && !isToolGeneratorRoute);

  if (!token && !isPublicRoute) {
    return <Navigate to="/signin" replace />;
  }

  if (token && (location.pathname === '/' || location.pathname === '/signin')) {
    return <Navigate to="/home" replace />;
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {!!token && <TopNav />}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: isPublicRoute ? 0 : 3,
            bgcolor: 'background.default',
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default AppLayout;
