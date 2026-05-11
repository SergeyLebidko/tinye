import classNames from 'classnames';
import { baseKeymap, splitBlock } from 'prosemirror-commands';
import { keymap } from 'prosemirror-keymap';
import { EditorState, type Plugin } from 'prosemirror-state';
import { EditorView } from 'prosemirror-view';
import { type FC, useEffect, useRef } from 'react';

import { useStore } from '../../stores/useStore';
import styles from './Editor.module.scss';
import { schema } from './schema';

type Props = {
  className?: string;
  plugins?: readonly Plugin[];
}

const EMPTY_PLUGINS: readonly Plugin[] = [];

const Editor: FC<Props> = ({ className, plugins = EMPTY_PLUGINS }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const { documentStore } = useStore();

  useEffect(() => {
    if (!editorRef.current) return;

    const state = EditorState.create({
      schema,
      doc: schema.node('doc', null, [schema.node('paragraph')]),
      plugins: [
        ...plugins,
        keymap({
          Enter: splitBlock,
        }),
        keymap(baseKeymap),
      ] as Plugin[],
    });

    const view = new EditorView(editorRef.current, {
      state,
      dispatchTransaction(transaction) {
        if (!viewRef.current) return;

        const newState = viewRef.current.state.apply(transaction);
        viewRef.current.updateState(newState);
        documentStore.setState(newState);
        documentStore.setSelection(newState.selection);
      },
    });

    viewRef.current = view;
    documentStore.setView(view);
    documentStore.setState(state);
    documentStore.setSelection(state.selection);
    view.focus();

    return () => {
      view.destroy();
      documentStore.clearEditorData();
    };
  }, [documentStore, plugins]);

  return (
    <div
      className={classNames(styles.editorContainer, className)}
      ref={editorRef}
    />
  );
};

export default Editor;
