import React, { ReactNode } from 'react';

import { RootStore, RootStoreContext } from '../stores/config/RootStore';

interface StoreProviderProps {
  children: ReactNode;
}

const rootStore = new RootStore();

export const StoreProvider: React.FC<StoreProviderProps> = ({ children }) => {
  return (
    <RootStoreContext.Provider value={ rootStore }>
      { children }
    </RootStoreContext.Provider>
  );
};