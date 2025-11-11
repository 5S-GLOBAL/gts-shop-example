import * as React from 'react';
import cx from 'clsx';

import classes from './SearchLinks.module.css';
import { Text, Stack, ThemeIcon, Box } from '@mantine/core';
import { IconTag } from '@tabler/icons-react';

import { IProduct } from '#types';
import Link from 'next/link';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  product: IProduct;
}>;

const SearchLinks: React.FC<Props> = ({ product, className }) => {
  const { brand, categories } = product;
  const category = categories[0];

  return (
    <Box className={cx(classes.root, className)}>
      {category && (
        <Link
          className={classes.item}
          href={`/c/${category.tag}`}
        >
          <ThemeIcon
            color="gray"
            size={42}
            variant="light"
            radius="xl"
          >
            <IconTag
              size={24}
              stroke={1}
            />
          </ThemeIcon>

          <Stack gap={6}>
            <Text fw={500}>{category.name}</Text>

            <Text
              inline
              c="dimmed"
              size="sm"
            >
              Все товары категории
            </Text>
          </Stack>
        </Link>
      )}

      <Link
        className={classes.item}
        href={`/b/${brand.tag}`}
      >
        <ThemeIcon
          color="gray"
          size={42}
          variant="light"
          radius="xl"
        >
          <IconTag
            size={24}
            stroke={1}
          />
        </ThemeIcon>

        <Stack gap={6}>
          <Text fw={500}>{brand.name}</Text>

          <Text
            inline
            c="dimmed"
            size="sm"
          >
            Все товары бренда
          </Text>
        </Stack>
      </Link>

      {category && (
        <Link
          className={classes.item}
          href={`/cb/${category?.tag}/${brand.tag}`}
        >
          <ThemeIcon
            color="gray"
            size={42}
            variant="light"
            radius="xl"
          >
            <IconTag
              size={24}
              stroke={1}
            />
          </ThemeIcon>

          <Stack gap={6}>
            <Text fw={500}>
              {category.name} {brand.name}
            </Text>

            <Text
              inline
              c="dimmed"
              size="sm"
            >
              Категория и бренд
            </Text>
          </Stack>
        </Link>
      )}
    </Box>
  );
};

export default SearchLinks;
