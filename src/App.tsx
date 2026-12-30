import React from 'react';
import { HeadphoneProductPage } from './pages/HeadphoneProductPage';
import { CartProvider } from './store/CartContext';

export const App: React.FC = () => {
  return (
    <CartProvider>
      <HeadphoneProductPage />
    </CartProvider>
  );
};

export default App;
