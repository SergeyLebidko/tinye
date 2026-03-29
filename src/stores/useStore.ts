import { useContext } from 'react';

import { type RootStore } from './RootStore';
import { StoreContext } from './StoreContext';

export const useStore = (): RootStore => {
  const store = useContext(StoreContext);

  if (!store) {
    throw new Error('useStore must be used within StoreProvider');
  }

  return store;
};
