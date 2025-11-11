'use client';

import * as React from 'react';
import cx from 'clsx';
import { IProduct } from '#types';

import classes from './Info.module.css';
import { Text, Tabs, Box, Stack, Group } from '@mantine/core';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  product: IProduct;
}>;

const Info: React.FC<Props> = ({ product, className }) => {
  return (
    <Box className={cx(classes.root, className)}>
      <Tabs defaultValue="description">
        <Tabs.List>
          <Tabs.Tab value="description">
            <Text tt="uppercase">Описание</Text>
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="description">
          <Stack gap="xl">
            <Stack mt="xl">
              <Text fw={500}>{product.name}</Text>
            </Stack>

            <Stack className={classes.description}>
              <Text>{product.description}</Text>
            </Stack>

            <Stack className={classes.properties}>
              <Text fw={500}>Подробные характеристики</Text>

              <Stack gap="xs">
                {product.properties.map((item, idx) => (
                  <Group
                    key={idx}
                    className={classes.property}
                    justify="space-between"
                    wrap="nowrap"
                    gap="xs"
                  >
                    <Text
                      c="dimmed"
                      fw={500}
                      size="sm"
                    >
                      {item.name}
                    </Text>

                    <Box className={classes.divider} />

                    <Text
                      size="sm"
                      ta="right"
                    >
                      {item.description}
                    </Text>
                  </Group>
                ))}
              </Stack>
            </Stack>
          </Stack>
        </Tabs.Panel>

        <Tabs.Panel value="brand">
          <Box py="md">Brand</Box>
        </Tabs.Panel>
      </Tabs>
    </Box>
  );
};

export default Info;
