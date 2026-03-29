import { computed,makeAutoObservable } from 'mobx';
import type { EditorState, Selection } from 'prosemirror-state';
import type { EditorView } from 'prosemirror-view';

class DocumentStore {
  title = '';
  documentId = '';
  view: EditorView | null = null;
  state: EditorState | null = null;
  selection: Selection | null = null;

  constructor() {
    makeAutoObservable(this, {
      charCount: computed,
    });
  }

  get charCount(): number {
    if (!this.state) return 0;
    const text = this.state.doc.textContent;
    return text.length;
  }

  setTitle(title: string) {
    this.title = title;
  }

  setDocumentId(id: string) {
    this.documentId = id;
  }

  setView(view: EditorView | null) {
    this.view = view;
  }

  setState(state: EditorState | null) {
    this.state = state;
  }

  setSelection(selection: Selection | null) {
    this.selection = selection;
  }

  clearEditorData() {
    this.view = null;
    this.state = null;
    this.selection = null;
  }
}

export const documentStore = new DocumentStore();
