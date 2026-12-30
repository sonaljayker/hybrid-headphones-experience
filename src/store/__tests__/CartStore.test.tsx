import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { CartProvider } from '../CartContext';
import { CartDrawer } from '../../components/CartDrawer';
import { StoreCatalogSection } from '../../products/headphones/StoreCatalogSection';

describe('HELIOS E-Commerce Storefront & Cart', () => {
  it('adds flagship headphones with HELIOSCare+, applies HELIOS10 promo, and completes demo checkout', () => {
    render(
      <CartProvider>
        <StoreCatalogSection studioTheme="dark" onJumpToStudio={vi.fn()} />
        <CartDrawer studioTheme="dark" />
      </CartProvider>
    );

    // Enable HELIOSCare+ (+$59 => $608)
    fireEvent.click(screen.getByText('Add HELIOSCare+ Protection'));
    fireEvent.click(screen.getByRole('button', { name: /Add to Bag — \$608/i }));

    // CartDrawer opens with item
    expect(screen.getByRole('dialog', { name: 'HELIOS Shopping Bag' })).toBeInTheDocument();
    expect(screen.getByText('+ HELIOSCare+ 2-Year Protection')).toBeInTheDocument();

    // Apply promo code HELIOS10 (10% off $608 => -$61 => $547)
    const promoInput = screen.getByPlaceholderText('HELIOS10');
    fireEvent.change(promoInput, { target: { value: 'helios10' } });
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(screen.getByText('HELIOS10 applied (10% off)')).toBeInTheDocument();

    // Proceed to checkout and place demo order
    fireEvent.click(screen.getByRole('button', { name: /Proceed to Checkout/i }));
    fireEvent.change(screen.getByPlaceholderText('Alex Mercer'), { target: { value: 'Jane Doe' } });
    fireEvent.change(screen.getByPlaceholderText('alex@helios.audio'), {
      target: { value: 'jane@helios.audio' },
    });
    fireEvent.change(screen.getByPlaceholderText('100 Studio Way, San Francisco, CA'), {
      target: { value: '123 Market St' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Place Demo Order/i }));

    expect(screen.getByText('Order Confirmed (Demo)')).toBeInTheDocument();
  });
});
