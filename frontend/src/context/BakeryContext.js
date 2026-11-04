import { createContext, useContext } from 'react';

export const BakeryContext = createContext(null);

export function useBakery() {
  const context = useContext(BakeryContext);
  if (!context) {
    throw new Error('useBakery must be used within a BakeryProvider');
  }
  return context;
}
