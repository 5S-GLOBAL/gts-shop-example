'use client';

import * as React from 'react';
import cx from 'clsx';

import classes from './Search.module.css';
import { Box, Breadcrumbs, Container, Group, Stack, Title } from '@mantine/core';

import Items from './Items';
import Left from './Left';
import Link from 'next/link';
import Count from './Count';

import { categoriesFilter, searchLinks } from './utils';
import { Configure } from 'react-instantsearch';
import { IBreadcrumbs } from '#app/api/categories/[slug]/route';
import { IBrand, ICategory } from '#types';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  type?: 'categories' | 'brands';
  title: string;
  brand?: IBrand;
  category?: ICategory;
  breadcrumbs: IBreadcrumbs[];
}>;

const Search: React.FC<Props> = ({ title, brand, category, breadcrumbs, className }) => {
  const links = searchLinks({ breadcrumbs, brand, category });

  const categoryFilter = React.useMemo(() => {
    if (!category) {
      return;
    }

    return categoriesFilter(breadcrumbs);
  }, [breadcrumbs, category]);

  return (
    <>
      {brand ? (
        <Configure filters={`brand.name:=${brand.name}`} />
      ) : (
        <Configure filters={undefined} />
      )}

      <Container
        className={cx(classes.root, className)}
        size="xl"
      >
        <Stack
          className={classes.top}
          gap="sm"
          py="sm"
        >
          <Breadcrumbs className={classes.breadcrumbs}>
            <Link href="/">Главная</Link>

            {links.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
              >
                {item.name}
              </Link>
            ))}
          </Breadcrumbs>

          <Group>
            <Title order={1}>{title}</Title>
            <Count />
          </Group>
        </Stack>

        <Box className={classes.bottom}>
          <Box
            className={classes.left}
            visibleFrom="sm"
          >
            <Left initialValue={categoryFilter} />
          </Box>

          <Box className={classes.body}>
            <Items />
          </Box>
        </Box>
      </Container>
    </>
  );
};

export default Search;
