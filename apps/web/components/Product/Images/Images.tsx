'use client';

import * as React from 'react';
import cx from 'clsx';
import { IProduct } from '#types';

import classes from './Images.module.css';
import { Box, Button, Stack } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

import Image from 'next/image';
import { imageLoader } from '#utils/cdnImageLoader';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  alt: string;
  images: IProduct['images'];
}>;

const Images: React.FC<Props> = ({ alt, images, className }) => {
  const [opened, { open }] = useDisclosure(false);
  const visibleImgs = opened ? [...images] : [...images].slice(0, 2);
  const showMore = images.length > 2;

  return (
    <Stack
      className={cx(classes.root, className)}
      align="center"
      gap="xl"
      visibleFrom="sm"
    >
      <Box className={classes.images}>
        {visibleImgs.map((img, idx) => (
          <Box
            key={idx}
            className={classes.image}
          >
            <Image
              loader={imageLoader}
              alt={alt}
              src={img.url}
              fill
            />
          </Box>
        ))}
      </Box>

      {showMore && !opened && (
        <Button
          onClick={open}
          radius="xl"
          variant="outline"
        >
          Показать все фото
        </Button>
      )}
    </Stack>
  );
};

export default Images;
