import { IBreadcrumbs } from '#app/api/categories/[slug]/route';
import { IBrand, ICategory } from '#types';

export interface ISearchLinks {
  breadcrumbs: IBreadcrumbs[];
  brand: IBrand | undefined;
  category: ICategory | undefined;
}

export const getRootPath = ({ brand, category }: ISearchLinks): { href: string; name: string } => {
  if (brand && category) {
    return { href: '/cb', name: 'Каталог' };
  }

  if (brand && !category) {
    return { href: '/b', name: 'Бренды' };
  }

  if (!brand && category) {
    return { href: '/c', name: 'Каталог' };
  }

  return { href: '/c', name: 'Каталог' };
};

export const searchLinks = (props: ISearchLinks) => {
  const { brand, breadcrumbs } = props;
  const rootPath = getRootPath(props);

  const items = [...breadcrumbs].map((item) => ({
    href: [rootPath.href, item.tag, brand?.tag].filter((item) => !!item).join('/'),
    name: item.name,
  }));

  return [rootPath, ...items];
};
