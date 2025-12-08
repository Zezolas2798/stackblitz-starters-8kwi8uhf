// app/page.tsx
'use client'; 

import {
  Container,
  Typography,
  Grid,
  Card,
  CardActionArea,
  Box,
} from '@mui/material';
import Link from 'next/link';
import KitchenIcon from '@mui/icons-material/Kitchen';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import PeopleIcon from '@mui/icons-material/People';
import PrintIcon from '@mui/icons-material/Print'; // Ícone novo

export default function HomePage() {
  return (
    <Container maxWidth="lg" sx={{ mt: 6, mb: 4 }}>
      <Box sx={{ mb: 6, textAlign: 'center' }}>
        <Typography variant="h3" component="h1" fontWeight="bold" gutterBottom color="primary.main">
          Gestor Nutricional
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: '600px', mx: 'auto' }}>
          Sistema integrado para cálculo de tabelas nutricionais e fichas técnicas.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        
        {/* CARD 1: CRIAR NOVA RECEITA */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%', borderRadius: 2, transition: '0.3s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 } }}>
            <CardActionArea component={Link} href="/receitas/criar" sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <Box sx={{ bgcolor: '#e3f2fd', p: 2, borderRadius: '50%', mb: 2 }}>
                <NoteAddIcon color="primary" fontSize="large" />
              </Box>
              <Typography variant="h6" gutterBottom>Nova Receita</Typography>
              <Typography variant="body2" color="text.secondary">
                Cadastre preparações, calcule rendimentos e gere rótulos automaticamente.
              </Typography>
            </CardActionArea>
          </Card>
        </Grid>

        {/* CARD 2: INGREDIENTES */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%', borderRadius: 2, transition: '0.3s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 } }}>
            <CardActionArea component={Link} href="/ingredientes" sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <Box sx={{ bgcolor: '#f3e5f5', p: 2, borderRadius: '50%', mb: 2 }}>
                <KitchenIcon color="secondary" fontSize="large" />
              </Box>
              <Typography variant="h6" gutterBottom>Ingredientes</Typography>
              <Typography variant="body2" color="text.secondary">
                Gerencie sua base de dados, informações nutricionais e alergênicos.
              </Typography>
            </CardActionArea>
          </Card>
        </Grid>

        {/* CARD 3: RELATÓRIOS (NOVO) */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%', borderRadius: 2, transition: '0.3s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 } }}>
            <CardActionArea component={Link} href="/relatorios" sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <Box sx={{ bgcolor: '#e8f5e9', p: 2, borderRadius: '50%', mb: 2 }}>
                <PrintIcon color="success" fontSize="large" />
              </Box>
              <Typography variant="h6" gutterBottom>Relatórios</Typography>
              <Typography variant="body2" color="text.secondary">
                Gere e imprima Fichas Técnicas de Produção e Catálogos de Rotulagem (PDF).
              </Typography>
            </CardActionArea>
          </Card>
        </Grid>

        {/* CARD 4: CLIENTES */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%', borderRadius: 2, transition: '0.3s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 } }}>
            <CardActionArea component={Link} href="/clientes" sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <Box sx={{ bgcolor: '#fff3e0', p: 2, borderRadius: '50%', mb: 2 }}>
                <PeopleIcon color="warning" fontSize="large" />
              </Box>
              <Typography variant="h6" gutterBottom>Clientes</Typography>
              <Typography variant="body2" color="text.secondary">
                Organize receitas por cliente ou unidade de negócio.
              </Typography>
            </CardActionArea>
          </Card>
        </Grid>

      </Grid>
    </Container>
  );
}