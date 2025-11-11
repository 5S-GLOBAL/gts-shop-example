import * as React from 'react';
import cx from 'clsx';
import { IProduct } from '#types';
import { IBreadcrumbs } from '#app/api/products/[slug]/route';

import classes from './Product.module.css';
import { Box, Stack, Title, Text, rem, Badge } from '@mantine/core';
import Link from 'next/link';
import { IconGenderFemme, IconGenderMale } from '@tabler/icons-react';

import Images from './Images';
import Info from './Info';
import Variations from './Variations';
import Breadcrumbs from './Breadcrumbs';
import Carousel from './Carousel';
import SearchLinks from './SearchLinks';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  product: IProduct;
  breadcrumbs: IBreadcrumbs[];
}>;

const Product: React.FC<Props> = ({ product, breadcrumbs, className }) => {
  return (
    <Box className={cx(classes.root, className)}>
      <Box className={classes.breadcrumbs}>
        <Breadcrumbs breadcrumbs={breadcrumbs} />
      </Box>

      <Box
        className={classes.images}
        visibleFrom="sm"
      >
        <Images
          alt={product.name}
          images={product.images}
        />
      </Box>

      <Box
        className={classes.images}
        hiddenFrom="sm"
      >
        <Carousel
          alt={product.name}
          images={product.images}
        />
      </Box>

      <Stack className={classes.description}>
        <Info product={product} />
      </Stack>

      <Box className={classes.footer}>
        <SearchLinks product={product} />
      </Box>

      <Box className={classes.info}>
        <Stack gap="xs">
          <Text
            component={Link}
            href={`/b/${product.brand.tag}`}
            size={rem(28)}
            fw={500}
          >
            {product.brand.name}
          </Text>

          <Title
            order={1}
            size={rem(20)}
            c="dimmed"
            lh={1.4}
            fw={400}
          >
            {product.name}
          </Title>

          {product.gender === 'female' && (
            <Badge
              size="lg"
              color="red"
              variant="light"
              leftSection={
                <IconGenderFemme
                  stroke={1.2}
                  size={20}
                />
              }
            >
              Для нее
            </Badge>
          )}

          {product.gender === 'male' && (
            <Badge
              size="lg"
              color="blue"
              variant="light"
              leftSection={
                <IconGenderMale
                  stroke={1.2}
                  size={20}
                />
              }
            >
              Для него
            </Badge>
          )}
        </Stack>

        <Variations product={product} />
      </Box>
    </Box>
  );
};

export default Product;
