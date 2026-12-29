import { useEffect } from 'react';
import { business } from '@/config/business';

// Canonical production URL — keep in sync with the Vercel deployment / sitemap.
export const SITE_URL = 'https://project-five-theta-19.vercel.app';

const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const OG_IMAGE_WIDTH = '1200';
const OG_IMAGE_HEIGHT = '630';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function setJsonLd(id: string, data: unknown) {
  let el = document.querySelector<HTMLScriptElement>(`script[data-seo-id="${id}"]`);
  if (!el) {
    el = document.createElement('script');
    el.setAttribute('type', 'application/ld+json');
    el.setAttribute('data-seo-id', id);
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export function useSEO(title: string, description: string, path = '/') {
  useEffect(() => {
    const fullTitle = `${title} | ${business.name}`;
    const url = `${SITE_URL}${path}`;

    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', 'index, follow, max-image-preview:large');
    setLink('canonical', url);

    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', business.name);
    setMeta('property', 'og:locale', 'en_NA');
    setMeta('property', 'og:image', OG_IMAGE);
    setMeta('property', 'og:image:width', OG_IMAGE_WIDTH);
    setMeta('property', 'og:image:height', OG_IMAGE_HEIGHT);
    setMeta('property', 'og:image:alt', `${business.name} — ${business.location}`);

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', OG_IMAGE);

    // Breadcrumb structured data for every page
    const items = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }];
    if (path !== '/') {
      items.push({ '@type': 'ListItem', position: 2, name: title, item: url });
    }
    setJsonLd('breadcrumb', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items,
    });
  }, [title, description, path]);
}

export function useFaqSchema(items: { question: string; answer: string }[]) {
  useEffect(() => {
    setJsonLd('faq', {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
    return () => {
      document.querySelector('script[data-seo-id="faq"]')?.remove();
    };
  }, [items]);
}

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ExerciseGym',
  '@id': `${SITE_URL}/#gym`,
  name: business.name,
  alternateName: business.shortName,
  slogan: business.tagline,
  description:
    'A modern, welcoming fitness destination in Oshakati East, Namibia. Strength training, cardio, free weights, machines, functional training and personal training for every level.',
  url: SITE_URL,
  image: OG_IMAGE,
  logo: `${SITE_URL}/images/okave-logo.png`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Oshakati',
    addressRegion: 'Oshana Region',
    addressCountry: 'NA',
  },
  areaServed: { '@type': 'City', name: 'Oshakati' },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: business.geo.lat,
    longitude: business.geo.lng,
  },
  hasMap: business.mapsUrl,
};
