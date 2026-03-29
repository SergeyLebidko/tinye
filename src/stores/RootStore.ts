import { documentStore } from './DocumentStore';

export const rootStore = {
  documentStore,
};

export type RootStore = typeof rootStore;
