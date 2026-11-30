import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { site } from '../config/site.config';
import { img } from '../lib/utils';

/** Per-page title, description, canonical and Open Graph tags (values from config/data). */
export default function Seo({ title, description, image, type = 'website' }: { title?: string; description?: string; image?: string; type?: string }) {
  const { pathname } = useLocation();
  const fullTitle = title ? site.seo.titleTemplate.replace('%s', title) : site.seo.defaultTitle;
  const desc = description ?? site.seo.description;
  const url = `${site.seo.siteUrl}${pathname}`;
  const ogImage = `${site.seo.siteUrl}${image ? img(image) : site.seo.ogImage}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:site_name" content={site.brand.name} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
