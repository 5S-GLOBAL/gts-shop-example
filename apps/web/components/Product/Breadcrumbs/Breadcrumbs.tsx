import * as React from 'react';

import classes from './Breadcrumbs.module.css';
import { Breadcrumbs as BreadcrumbsComponent } from '@mantine/core';

import Link from 'next/link';
import { IBreadcrumbs } from '#app/api/products/[slug]/route';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  breadcrumbs: IBreadcrumbs[];
}>;

const Breadcrumbs: React.FC<Props> = ({ breadcrumbs, className }) => {
  return (
    <BreadcrumbsComponent
      classNames={classes}
      className={className}
    >
      {breadcrumbs.map((item) => (
        <Link
          key={item.depth}
          href={`/c/${item.tag}`}
        >
          {item.name}
        </Link>
      ))}
    </BreadcrumbsComponent>
  );
};

export default Breadcrumbs;
