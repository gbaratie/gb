import type { AppProps } from 'next/app';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from '@/src/config';

/**
 * Composant App personnalisé utilisé par Next.js pour initialiser les pages.
 * Enveloppe chaque page avec le ThemeProvider MUI et injecte les styles de base.
 * Le titre et la description du site peuvent être surchargés dans chaque page via Head.
 */
function MyApp({ Component, pageProps }: AppProps) {
  // Préfixe GitHub Pages (/gb en production) : les liens d'icônes doivent l'inclure.
  const base = useRouter().basePath;
  return (
    <>
      <Head>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
        <meta name="theme-color" content="#0f1116" />
        <meta name="apple-mobile-web-app-title" content="GB" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href={`${base}/icons/apple-touch-icon.png`}
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href={`${base}/icons/favicon-32.png`}
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href={`${base}/icons/favicon-16.png`}
        />
        <link rel="icon" href={`${base}/icons/favicon.ico`} sizes="any" />
        <link rel="manifest" href={`${base}/manifest.webmanifest`} />
      </Head>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
    </>
  );
}

export default MyApp;
