import { useEffect } from 'react';
import { business } from '@/config/business';

const SITE_URL = typeof window !== 'undefined' ? window.location.origin : 'https://okavefitness.example';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSEO(title: string, description: string, path = '/') {
  useEffect(() => {
    document.title = `${title} | ${business.name}`;
    setMeta('name', 'description', description);
    const url = `${SITE_URL}${path}`;
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);
    setMeta('property', 'og:title', `${title} | ${business.name}`);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', business.name);
    setMeta('property', 'og:locale', 'en_NA');
    setMeta('name', 'twitter:title', `${title} | ${business.name}`);
    setMeta('name', 'twitter:description', description);
  }, [title, description, path]);
}

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ExerciseGym',
  name: business.name,
  slogan: business.tagline,
  description:
    'A modern, welcoming fitness destination in Oshakati East, Namibia. Strength training, cardio, free weights, machines, functional training and personal training for every level.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Oshakati',
    addressRegion: 'Oshana Region',
    addressCountry: 'NA',
  },
  hasMap: business.mapsUrl,
  geo: {
    '@type': 'GeoCoordinates',
    latitude: business.geo.lat,
    longitude: business.geo.lng,
  },
  url: SITE_URL,
};
