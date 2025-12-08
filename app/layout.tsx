import type { Metadata } from "next";
import "./globals.css";

// Importe o AppRouterCacheProvider para o App Router do Next.js
import { AppRouterCacheProvider } from '@mui/material-nextjs/v13-appRouter';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';

// Importe os caminhos corretos (nível acima do 'app')
import theme from '../lib/theme'; 
import AppHeader from '../components/AppHeader';
import { ClientProvider } from '../lib/ClientContext'; 

// Suas fontes Roboto existentes
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

export const metadata: Metadata = {
  title: "Sistema de Fichas Técnicas",
  description: "Gerado por você e Gemini",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      {/* A CORREÇÃO ESTÁ AQUI: 
        O 'style' foi removido do <body>.
        O <CssBaseline /> abaixo cuidará de aplicar a cor de fundo.
      */}
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            
            {/* O ClientProvider envolve o Header e o Conteúdo */}
            <ClientProvider>
              <AppHeader />
              <Box component="main">
                {children}
              </Box>
            </ClientProvider>
            
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}