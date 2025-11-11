import Layout from '#components/Product/Layout';
import * as React from 'react';

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return <Layout>{children}</Layout>;
}
