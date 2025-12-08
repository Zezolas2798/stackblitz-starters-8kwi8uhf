// components/AppHeader.tsx
'use client';

import * as React from 'react';
import { AppBar, Toolbar, Typography, Box, Button } from '@mui/material';
import Link from 'next/link';
import ScienceIcon from '@mui/icons-material/Science';
import PrintIcon from '@mui/icons-material/Print'; // Ícone para Relatórios

import ClientSelector from './ClientSelector'; 

export default function AppHeader() {
  return (
    <AppBar position="static" color="inherit" elevation={1} sx={{ borderBottom: '1px solid #e0e0e0' }}>
      <Toolbar>
        {/* Lado Esquerdo: Ícone e Título */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <ScienceIcon color="primary" sx={{ mr: 1.5 }} />
          <Typography 
            variant="h6" 
            component={Link} 
            href="/" 
            sx={{ 
              color: 'text.primary', 
              textDecoration: 'none',
              fontWeight: 700,
              mr: 4,
              letterSpacing: '-0.5px'
            }}
          >
            Gestor Nutricional
          </Typography>
        </Box>
        
        {/* Seletor de Cliente */}
        <ClientSelector />
        
        {/* Espaçador */}
        <Box sx={{ flexGrow: 1 }} />
        
        {/* Lado Direito: Botões de Navegação */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button 
            component={Link} 
            href="/ingredientes"
            color="inherit"
            sx={{ fontWeight: 500 }}
          >
            Ingredientes
          </Button>
          <Button 
            component={Link} 
            href="/receitas"
            color="inherit"
            sx={{ fontWeight: 500 }}
          >
            Receitas
          </Button>
          
          {/* NOVO BOTÃO: RELATÓRIOS */}
          <Button 
            component={Link} 
            href="/relatorios"
            variant="outlined"
            color="primary"
            startIcon={<PrintIcon />}
            sx={{ ml: 1, fontWeight: 600 }}
          >
            Relatórios
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}