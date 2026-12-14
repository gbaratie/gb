import type { AppProps } from 'next/app';
import Head from 'next/head';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from '@/src/config';
import { basePath } from '@/src/config/basePath';

/**
 * Composant App personnalisé utilisé par Next.js pour initialiser les pages.
 * Enveloppe chaque page avec le ThemeProvider MUI et injecte les styles de base.
 * Le titre et la description du site peuvent être surchargés dans chaque page via Head.
 */
function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
        <meta name="apple-mobile-web-app-title" content="GB" />
        <meta name="theme-color" content="#0f1116" />
        <link rel="apple-touch-icon" sizes="180x180" href={`${basePath}/icons/gb-profile-v1/apple-touch-icon.png`} />
        <link rel="icon" type="image/png" sizes="32x32" href={`${basePath}/icons/gb-profile-v1/favicon-32.png`} />
        <link rel="icon" type="image/png" sizes="16x16" href={`${basePath}/icons/gb-profile-v1/favicon-16.png`} />
        <link rel="icon" sizes="any" href={`${basePath}/icons/gb-profile-v1/favicon.ico`} />
        <link rel="manifest" href={`${basePath}/manifest.webmanifest`} />
      </Head>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
    </>
  );
}

export default MyApp;
