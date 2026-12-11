import { render, screen } from '@testing-library/react';
import CaseStudies from './CaseStudies';

test('shows supplied project screenshots and the database case study', () => {
  render(<CaseStudies />);

  expect(screen.getByRole('img', { name: 'AHlife Technologies LTD Website project screenshot' }))
    .toHaveAttribute('src', '/case-studies/ahlife-website.png');
  expect(screen.getByRole('img', { name: 'Higher Spiritual Paths project screenshot' }))
    .toHaveAttribute('src', '/case-studies/higher-spiritual-paths.png');
  expect(screen.getByRole('img', { name: 'Database project screenshot' }))
    .toHaveAttribute('src', '/case-studies/database.png');
  expect(screen.getByRole('heading', { name: 'Database' })).toBeInTheDocument();
});