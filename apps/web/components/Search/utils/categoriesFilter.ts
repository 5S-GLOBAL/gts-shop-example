import { IBreadcrumbs } from '#app/api/categories/[slug]/route';

// filter_by:="categories.lvl0:=[`Health & Beauty`]"
// filter_by:="categories.lvl1:=[`Health & Beauty > Fragrance`]"

export function categoriesFilter(breadcrumbs: IBreadcrumbs[]): string | undefined {
  if (breadcrumbs.length == 0) {
    return;
  }

  return breadcrumbs.map((item) => item.name).join(' > ');
}
