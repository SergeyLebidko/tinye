import { createContext } from 'react';

import { type RootStore,rootStore } from './RootStore';

export const StoreContext = createContext<RootStore>(rootStore);
