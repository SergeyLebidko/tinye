import { makeAutoObservable } from 'mobx';

class DocumentStore {
  title = '';
  documentId = '';

  constructor() {
    makeAutoObservable(this);
  }

  setTitle(title: string) {
    this.title = title;
  }

  setDocumentId(id: string) {
    this.documentId = id;
  }
}

export const documentStore = new DocumentStore();
