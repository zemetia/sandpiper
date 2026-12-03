import type { Block } from 'payload';

import { link } from '../fields/link';

export const SOCIAL_PLATFORMS = ['instagram', 'tiktok', 'facebook'] as const;

export const LandingSocial: Block = {
  slug: 'landingSocial',
  interfaceName: 'LandingSocialBlock',
  labels: { singular: 'Social gallery', plural: 'Social galleries' },
  admin: { group: 'Landing page' },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          localized: true,
          admin: { width: '40%', placeholder: '#SANDPIPERPHILLY' },
        },
        {
          name: 'heading',
          type: 'textarea',
          localized: true,
          admin: { width: '60%', placeholder: 'Follow and tag us on\ninstagram!' },
        },
      ],
    },
    {
      name: 'photos',
      type: 'array',
      maxRows: 7,
      labels: { singular: 'Photo', plural: 'Photos' },
      admin: {
        description:
          'Seven photos fill the desktop grid: 1 tall, then pairs. Phones show the first three.',
      },
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        {
          type: 'row',
          fields: [
            {
              name: 'platform',
              type: 'select',
              options: SOCIAL_PLATFORMS.map((value) => ({ label: value, value })),
              admin: { width: '40%', description: 'Icon on the stat pill.' },
            },
            {
              name: 'stat',
              type: 'text',
              localized: true,
              admin: { width: '60%', placeholder: '412K views', description: 'Empty = no pill.' },
            },
          ],
        },
      ],
    },
    {
      name: 'follow',
      type: 'group',
      label: 'Follow card',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'platform',
              type: 'select',
              defaultValue: 'instagram',
              options: SOCIAL_PLATFORMS.map((value) => ({ label: value, value })),
              admin: { width: '30%' },
            },
            {
              name: 'name',
              type: 'text',
              admin: { width: '30%', placeholder: 'Instagram' },
            },
            {
              name: 'handle',
              type: 'text',
              admin: { width: '40%', placeholder: '@sandpiper.philly' },
            },
          ],
        },
        { ...link({ appearances: false, required: false }), label: 'Follow button' },
      ],
    },
  ],
};
