import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { CmsImage } from './CmsImage';

describe('CmsImage', () => {
  it('renders a fallback placeholder when image is null', () => {
    const { container } = render(<CmsImage image={null} sizes="100vw" />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders media URLs directly without routing through /_next/image', () => {
    render(
      <CmsImage
        image={{
          url: '/api/media/file/buttermilk-pancakes.webp',
          alt: 'Buttermilk Pancakes',
          width: 1200,
          height: 800,
          position: '40% 60%',
        }}
        sizes="50vw"
      />,
    );
    const img = screen.getByRole('img', { name: 'Buttermilk Pancakes' });
    expect(img).toHaveAttribute('src', '/api/media/file/buttermilk-pancakes.webp');
    expect(img).toHaveStyle({ objectPosition: '40% 60%' });
  });
});
