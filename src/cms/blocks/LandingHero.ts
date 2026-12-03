import type { Block } from 'payload';

import { link } from '../fields/link';

export const LandingHero: Block = {
  slug: 'landingHero',
  interfaceName: 'LandingHeroBlock',
  labels: { singular: 'Landing hero (two photos)', plural: 'Landing heroes' },
  admin: { group: 'Landing page' },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      localized: true,
      admin: { placeholder: 'BREAKFAST · LUNCH · LAVAZZA COFFEE' },
    },
    {
      name: 'headline',
      type: 'textarea',
      localized: true,
      admin: { description: 'Each line is a line.', placeholder: 'Good mornings\non South St.' },
    },
    {
      name: 'slides',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      labels: { singular: 'Photo pair', plural: 'Photo pairs' },
      admin: {
        description:
          'Each pair slides in after the last. Desktop shows both side by side; phones fill the hero with the right photo and tilt the left one in the corner.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'photoLeft',
              type: 'upload',
              relationTo: 'media',
              required: true,
              admin: { width: '50%' },
            },
            {
              name: 'photoRight',
              type: 'upload',
              relationTo: 'media',
              required: true,
              admin: { width: '50%' },
            },
          ],
        },
      ],
    },
    {
      name: 'autoplay',
      type: 'number',
      defaultValue: 6,
      min: 0,
      max: 30,
      admin: { step: 1, description: 'Seconds per pair. 0 turns autoplay off.' },
    },
    { ...link({ appearances: false, required: false }), label: 'Button' },
    {
      name: 'info',
      type: 'text',
      localized: true,
      admin: { placeholder: 'Open daily 7am – 4pm · 1640 South St' },
    },
  ],
};
