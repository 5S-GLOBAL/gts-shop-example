'use client';

import * as React from 'react';

import classes from './Carousel.module.css';
import { Box } from '@mantine/core';
import { Carousel as CarouselComponent } from '@mantine/carousel';

import Image from 'next/image';
import { imageLoader } from '#utils/cdnImageLoader';
import { IProduct } from '#types';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  alt: string;
  images: IProduct['images'];
}>;

const Carousel: React.FC<Props> = ({ alt, images }) => {
  return (
    <CarouselComponent
      classNames={classes}
      withIndicators
      hiddenFrom="sm"
      emblaOptions={{ loop: true }}
    >
      {images.map((img, idx) => (
        <CarouselComponent.Slide key={idx}>
          <Box className={classes.slide}>
            <Image
              loader={imageLoader}
              alt={alt}
              src={img.url}
              fill
            />
          </Box>
        </CarouselComponent.Slide>
      ))}
    </CarouselComponent>
  );
};

export default Carousel;
