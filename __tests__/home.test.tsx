import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HeroSection from '@/app/components/HeroSection';
import DestinationExplorer from '@/app/components/DestinationExplorer';

describe('AtlasRoam travel guide experience', () => {
  it('renders the hero heading with its primary call to action', () => {
    render(<HeroSection />);

    expect(
      screen.getByRole('heading', {
        name: /a travel guide designed to feel like your personal concierge/i,
        level: 1
      })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /explore destinations/i })).toBeInTheDocument();
  });

  it('supports filtering destinations by region', async () => {
    const user = userEvent.setup();
    render(<DestinationExplorer />);

    const destinationRegion = screen.getByRole('region', {
      name: /handpicked places to inspire your next escape/i
    });
    await user.click(screen.getByRole('button', { name: /^europe$/i }));

    const regionCardHeadings = within(destinationRegion)
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent);

    expect(regionCardHeadings).toEqual(['Lisbon', 'Amalfi Coast']);
  });

  it('allows resetting style filters to reveal all destinations', async () => {
    const user = userEvent.setup();
    render(<DestinationExplorer />);

    const destinationRegion = screen.getByRole('region', {
      name: /handpicked places to inspire your next escape/i
    });

    await user.click(screen.getByRole('button', { name: /adventure/i }));
    let cardHeadings = within(destinationRegion)
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent);

    expect(cardHeadings).toEqual(['Cape Town']);

    await user.click(screen.getByRole('button', { name: /all travel styles/i }));
    cardHeadings = within(destinationRegion)
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent);

    expect(cardHeadings).toContain('Kyoto');
    expect(cardHeadings.length).toBeGreaterThan(1);
  });
});
