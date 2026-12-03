import type { Block } from 'payload';

import { link } from '../fields/link';

export const LandingFavorites: Block = {
  slug: 'landingFavorites',
  interfaceName: 'LandingFavoritesBlock',
  labels: { singular: 'Customer favorites', plural: 'Customer favorites' },
  admin: { group: 'Landing page' },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          localized: true,
          admin: { width: '40%', placeholder: 'ON THE MENU' },
        },
        {
          name: 'heading',
          type: 'text',
          localized: true,
          admin: { width: '60%', placeholder: 'Customer favorites' },
        },
      ],
    },
    {
      name: 'dishes',
      type: 'array',
      maxRows: 3,
      labels: { singular: 'Dish', plural: 'Dishes' },
      fields: [
        { name: 'menuItem', type: 'relationship', relationTo: 'menu-items', required: true },
        {
          name: 'title',
          type: 'text',
          localized: true,
          admin: { description: 'Optional — overrides the menu item name.' },
        },
        {
          name: 'description',
          type: 'textarea',
          localized: true,
          admin: { description: 'Optional — overrides the menu item description.' },
        },
        {
          name: 'tag',
          type: 'text',
          localized: true,
          admin: { placeholder: 'House favorite', description: 'Optional pill on the photo.' },
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          admin: { description: 'Optional — overrides the menu item photo.' },
        },
      ],
    },
    { ...link({ name: 'menuLink', appearances: false, required: false }), label: 'Full menu link' },
  ],
};
