import { IProduct } from '#types';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React from 'react';

export const VOLUMES = ['ml', 'oz', 'мл', 'унции'];

export function useVariants(product: IProduct) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const variantId = searchParams.get('v');

  const [variant, setVariant] = React.useState<IProduct['variants'][0] | undefined>(
    variantId ? product.variants.find((v) => v.provider_id === variantId) : product.variants[0]
  );

  const [color, setColor] = React.useState<string | undefined>(variant?.color?.value);

  const [size, setSize] = React.useState<string | undefined>(variant?.size?.value);

  const isVolume = product.variants.find((v) => v.size && VOLUMES.includes(v.size.unit));
  const isSize = !isVolume && product.variants.find((v) => v.size);
  const isColor = product.variants.find((v) => v.color);

  const updateUrl = React.useCallback(() => {
    if (!variant) {
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    params.set('v', variant.provider_id);

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [pathname, router, searchParams, variant]);

  const updateColor = (value: string) => {
    let newVariant;
    const cVariants = product.variants.filter((v) => v.color?.value === value);
    if (size) {
      const sVariant = cVariants.find((v) => v.size?.value === size);
      newVariant = sVariant || cVariants[0];
    } else {
      newVariant = cVariants[0];
    }

    if (!newVariant) return;

    setColor(newVariant.color!.value);
    setSize(newVariant.size?.value);
    setVariant(newVariant);

    updateUrl();
  };

  const updateSize = (value: string) => {
    let newVariant;
    const sVariants = product.variants.filter((v) => v.size?.value === value);
    if (color) {
      const cVariant = sVariants.find((v) => v.color?.value === size);
      newVariant = cVariant || sVariants[0];
    } else {
      newVariant = sVariants[0];
    }

    if (!newVariant) return;

    setSize(newVariant.size!.value);
    setColor(newVariant.color?.value);
    setVariant(newVariant);

    updateUrl();
  };

  return { variant, color, size, isVolume, isSize, isColor, updateColor, updateSize };
}
