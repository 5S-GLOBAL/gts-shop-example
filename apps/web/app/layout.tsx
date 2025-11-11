import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/carousel/styles.css';
import '@mantine/charts/styles.css';
import './global.css';

import React from 'react';
import { ColorSchemeScript, mantineHtmlProps, MantineProvider } from '@mantine/core';
import { theme } from '../theme';

import Layout from '../components/Layout';

import { AuthProvider } from '../providers/AuthProvider';
import { getCurrentUser } from '../providers/AuthProvider/utils/getCurrentUser';

import { ProductsProvider } from '#providers/ProductsProvider/ProductsProvider';
import { getActivePricesPolicy } from '#providers/ProductsProvider/utils/getActivePricesPolicy';

import { Roboto } from 'next/font/google';

const roboto = Roboto({
  weight: ['400', '500', '600'],
  subsets: ['cyrillic', 'latin'],
});

export const metadata = {
  title: 'Trezzy - Парфюмерия и аксессуары из Европы',
  description: `Мы не просто доставляем парфюмерию,
    мы доставляем эмоции. Проверенные временем ароматы и аксессуары,
    которые влюбляют с первой ноты
  `,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [profile, pricesPolicy] = await Promise.all([getCurrentUser(), getActivePricesPolicy()]);

  return (
    <html
      lang="en"
      className={roboto.className}
      {...mantineHtmlProps}
    >
      <head>
        <ColorSchemeScript />

        <link
          rel="icon"
          href="/favicon.ico"
          sizes="32x32"
        />

        <link
          rel="apple-touch-icon"
          href="/apple-touch-icon.png"
        />

        <link
          rel="manifest"
          href="/site.webmanifest"
        />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1"
        />
      </head>

      <body>
        <AuthProvider profile={profile}>
          <ProductsProvider prices_policy={pricesPolicy}>
            <MantineProvider theme={theme}>
              <Layout profile={profile}>{children}</Layout>
            </MantineProvider>
          </ProductsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
