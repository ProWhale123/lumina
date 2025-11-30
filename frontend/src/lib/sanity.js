import { createClient } from '@sanity/client';
import * as imageBuilderSource from '@sanity/image-url';

export const sanityClient = createClient({
  projectId: 'brc05vnd',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2023-05-03',
});

// A log alapján láttuk, hogy a függvény neve: createImageUrlBuilder
// Így hívjuk meg közvetlenül:
const builder = imageBuilderSource.createImageUrlBuilder(sanityClient);

export function urlFor(source) {
  return builder.image(source);
}