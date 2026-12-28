import type { StarlightRouteData } from '@astrojs/starlight/route-data';

/** The home page of the current language, ready to append a path to: such as `/` or `/ja/`. */
export function homePath({ locale }: StarlightRouteData): string {
  return locale ? `/${locale}/` : '/';
}
