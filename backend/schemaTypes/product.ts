// backend/schemaTypes/product.ts
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'product',
  title: 'Termék',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Név',
      type: 'string',
    }),
    // --- EZT A RÉSZT MÁSOLD BE ---
    defineField({
      name: 'slug',
      title: 'Slug (URL végződés)',
      type: 'slug',
      options: {
        source: 'name', // A Név mezőből generálja automatikusan
        maxLength: 96,
      },
    }),
    // -----------------------------
    defineField({
      name: 'price',
      title: 'Ár (HUF)',
      type: 'number',
    }),
    defineField({
      name: 'image',
      title: 'Kép',
      type: 'image',
      options: { hotspot: true }
    }),
    // Ha már itt vagyunk, adjunk hozzá egy leírást is, hogy legyen mit olvasni
    defineField({
      name: 'description',
      title: 'Leírás',
      type: 'text',
    }),
  ],
})