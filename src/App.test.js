import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the navigation and the hero title', () => {
  render(<App />);
  expect(screen.getByRole('navigation')).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Lanja ANDRIANJATOVO');
  expect(screen.getByRole('heading', { level: 2, name: /projets/i })).toBeInTheDocument();
});
