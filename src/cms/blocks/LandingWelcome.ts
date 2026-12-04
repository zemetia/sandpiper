import type { Block } from 'payload';

export const LandingWelcome: Block = {
  slug: 'landingWelcome',
  interfaceName: 'LandingWelcomeBlock',
  labels: { singular: 'Welcome', plural: 'Welcome sections' },
  admin: { group: 'Landing page' },
  fields: [
    {
      name: 'heading',
      type: 'textarea',
      localized: true,
      admin: { placeholder: 'Welcome to\nSandpiper Cafe', description: 'Each line is a line.' },
    },
    {
      name: 'paragraphs',
      type: 'array',
      labels: { singular: 'Paragraph', plural: 'Paragraphs' },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'text',
              type: 'textarea',
              localized: true,
              admin: { width: '75%' },
            },
            {
              name: 'tone',
              type: 'select',
              defaultValue: 'body',
              options: [
                { label: 'Intro (medium)', value: 'lead' },
                { label: 'Body', value: 'body' },
                { label: 'Sign-off (bold, cobalt)', value: 'closing' },
              ],
              admin: { width: '25%' },
            },
          ],
        },
      ],
    },
    {
      name: 'background',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Faded behind the text. Empty = plain cream.' },
    },
  ],
};
