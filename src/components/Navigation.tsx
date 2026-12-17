import React, { useEffect, useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import LightModeIcon from '@mui/icons-material/LightMode';
import List from '@mui/material/List';
import ListIcon from '@mui/icons-material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import { profile } from '../data';

const drawerWidth = 260;
const navItems: [string, string][] = [
  ['Work', 'projects'],
  ['Services', 'expertise'],
  ['Experience', 'history'],
  ['Contact', 'contact'],
];

type NavigationProps = {
  mode: string;
  modeChange: () => void;
};

function Navigation({ mode, modeChange }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleDrawerToggle = () => setMobileOpen((open) => !open);

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.getElementById('navigation');
      if (navbar) setScrolled(window.scrollY > navbar.clientHeight);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (section: string) => {
    setMobileOpen(false);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  const brand = (
    <button className="brand" onClick={() => scrollToSection('home')} aria-label="Back to top">
      <span className="brand-mark">{profile.initials}</span>
      <span className="brand-name">{profile.name}</span>
    </button>
  );

  const drawer = (
    <Box className="navigation-bar-responsive" onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
      <p className="mobile-menu-top"><ListIcon /> Menu</p>
      <Divider />
      <List>
        {navItems.map(([label, id]) => (
          <ListItem key={id} disablePadding>
            <ListItemButton sx={{ textAlign: 'center' }} onClick={() => scrollToSection(id)}>
              <ListItemText primary={label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <IconButton
        className="mobile-mode-toggle"
        onClick={(event) => { event.stopPropagation(); modeChange(); }}
        aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
      <Button
        variant="contained"
        className="mobile-hire-btn"
        onClick={() => scrollToSection('contact')}
      >
        Hire me
      </Button>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar component="nav" id="navigation" className={`navbar-fixed-top${scrolled ? ' scrolled' : ''}`}>
        <Toolbar className="navigation-bar">
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 1, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          <Box className="desktop-brand">{brand}</Box>

          <Box className="nav-right">
            {navItems.map(([label, id]) => (
              <Button key={id} onClick={() => scrollToSection(id)} className="nav-link">
                {label}
              </Button>
            ))}
            <Button
              variant="contained"
              className="hire-btn"
              onClick={() => scrollToSection('contact')}
            >
              Hire me
            </Button>
            <IconButton
              className="mode-toggle"
              onClick={modeChange}
              aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
      <nav>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
    </Box>
  );
}

export default Navigation;
