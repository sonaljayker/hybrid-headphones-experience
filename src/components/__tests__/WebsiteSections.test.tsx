import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Navbar } from '../layout/Navbar';
import { MobileMenu } from '../layout/MobileMenu';
import { ProductGallery } from '../product/ProductGallery';
import { ProductReviewsAndFAQ } from '../product/ProductReviewsAndFAQ';

describe('HELIOS Navbar & MobileMenu', () => {
  it('renders navigation links, bag count, and mobile drawer toggle', () => {
    const onToggleMobile = vi.fn();
    const onNavigate = vi.fn();

    render(
      <>
        <Navbar
          studioTheme="dark"
          onToggleTheme={vi.fn()}
          totalCount={2}
          onOpenCart={vi.fn()}
          onNavigate={onNavigate}
          mobileOpen={true}
          onToggleMobile={onToggleMobile}
        />
        <MobileMenu
          open={true}
          studioTheme="dark"
          onClose={onToggleMobile}
          onNavigate={onNavigate}
        />
      </>
    );

    expect(screen.getByText('HELIOS')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open shopping bag (2 items)' })).toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Mobile Navigation' })).toBeInTheDocument();
  });
});

describe('HELIOS ProductGallery Lightbox', () => {
  it('opens lightbox modal on click and supports next/close navigation', () => {
    render(<ProductGallery studioTheme="dark" />);

    fireEvent.click(screen.getByRole('button', { name: 'Inspect Front View' }));
    expect(screen.getByRole('dialog', { name: 'Front View preview' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next image' }));
    expect(screen.getByRole('dialog', { name: 'Ear Cushions preview' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Close gallery preview' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('HELIOS ProductReviewsAndFAQ', () => {
  it('toggles FAQ accordion items', () => {
    render(<ProductReviewsAndFAQ studioTheme="light" />);

    expect(screen.getByText('Sample Demonstration Reviews')).toBeInTheDocument();
    const warrantyBtn = screen.getByRole('button', {
      name: /What does the HELIOS warranty cover/i,
    });
    fireEvent.click(warrantyBtn);
    expect(warrantyBtn).toHaveAttribute('aria-expanded', 'true');
  });
});
