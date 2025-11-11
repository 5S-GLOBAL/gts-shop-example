'use client';

import * as React from 'react';
import cx from 'clsx';

import classes from './Items.module.css';
import { ActionIcon, Affix, rem, SimpleGrid, Transition } from '@mantine/core';
import { IconArrowUp } from '@tabler/icons-react';

import { useInfiniteHits } from 'react-instantsearch';
import { useProducts } from '#providers/ProductsProvider/ProductsProvider';
import { IProductHit } from '#providers/SearchProvider';
import { ICalcPriceParams, ICalcPriceResponse } from '#providers/ProductsProvider/utils/calcPrice';

import { ContextProp, VirtuosoGrid, VirtuosoGridHandle } from 'react-virtuoso';
import Item from './Item';
import Header from './Header';
import Footer from './Footer';

export type IContextProps = ContextProp<{
  calcPrice: (params: ICalcPriceParams) => ICalcPriceResponse;
  onNavigate: (slug: string) => void;
  handleScrollTop: () => void;
}>;

type ListProps = React.PropsWithChildren<React.ComponentPropsWithoutRef<typeof SimpleGrid>>;

const List = React.forwardRef<HTMLDivElement, ListProps>(({ children, ...props }, ref) => (
  <SimpleGrid
    ref={ref}
    cols={{ base: 2, xs: 2, sm: 2, md: 3, lg: 3, xl: 4 }}
    spacing={{ base: 'xs', md: 'md' }}
    {...props}
  >
    {children}
  </SimpleGrid>
));

List.displayName = 'List';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
  onScroll?: (top: number) => void;
}>;

const Items: React.FC<Props> = ({ onScroll, className }) => {
  const [scrolled, setScrolled] = React.useState<boolean>(false);
  const virtuosoRef = React.useRef<VirtuosoGridHandle | null>(null);

  const { items, showMore, showPrevious } = useInfiniteHits<IProductHit>();
  const { calcPrice } = useProducts();

  const handleScrollTop = () => {
    if (!virtuosoRef.current) {
      return;
    }

    virtuosoRef.current.scrollTo({ top: -480, behavior: 'smooth' });
  };

  const onNavigate = (slug: string) => {
    window.open(`/p/${slug}`, '_blank');
  };

  return (
    <>
      <VirtuosoGrid
        ref={virtuosoRef}
        className={cx(classes.wrapper, className, scrolled && classes.shadow)}
        context={{ calcPrice, onNavigate, handleScrollTop }}
        listClassName={classes.root}
        onScroll={(e) => onScroll?.(e.currentTarget.scrollTop)}
        data={items}
        components={{ Header, List, Footer }}
        startReached={showPrevious}
        endReached={showMore}
        atTopStateChange={(value) => setScrolled(!value)}
        useWindowScroll
        increaseViewportBy={480}
        itemContent={(index, hit, context) => (
          <Item
            key={index}
            hit={hit}
            {...context}
          />
        )}
      />

      <Affix position={{ bottom: 0, right: rem(32) }}>
        <Transition
          transition="slide-up"
          mounted={scrolled}
        >
          {(transitionStyles) => (
            <ActionIcon
              style={{ ...transitionStyles, transform: 'translateY(-50%)' }}
              size={48}
              radius="xl"
              onClick={handleScrollTop}
            >
              <IconArrowUp style={{ width: rem(18), height: rem(18) }} />
            </ActionIcon>
          )}
        </Transition>
      </Affix>
    </>
  );
};

export default React.memo(Items);
