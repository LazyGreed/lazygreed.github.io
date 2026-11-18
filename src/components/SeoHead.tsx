import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

interface SeoHeadProps {
  title?: string;
  description?: string;
  path?: string;
}

export function SeoHead({ title, description, path }: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = title
      ? siteConfig.seo.titleTemplate.replace('%s', title)
      : siteConfig.seo.defaultTitle;
    const desc = description || siteConfig.seo.defaultDescription;

    document.title = fullTitle;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    updateMeta('meta[name="description"]', desc);
    updateMeta('meta[property="og:title"]', fullTitle);
    updateMeta('meta[property="og:description"]', desc);

    if (siteConfig.productionDomain && path) {
      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      const cleanDomain = siteConfig.productionDomain.replace(/\/$/, '');
      canonical.href = `${cleanDomain}${path}`;
    }
  }, [title, description, path]);

  return null;
}
