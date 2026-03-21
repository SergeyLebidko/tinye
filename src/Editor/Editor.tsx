import { useEffect, useRef } from 'react';
import { EditorState, type Plugin } from 'prosemirror-state';
import { EditorView } from 'prosemirror-view';
import { keymap } from 'prosemirror-keymap';
import { baseKeymap, splitBlock } from 'prosemirror-commands';
import { schema } from './schema';
import styles from './Editor.module.scss';

const Editor = () => {
  const editorRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);

  useEffect(() => {
    if (!editorRef.current) return;

    const state = EditorState.create({
      schema,
      doc: schema.node('doc', null, [schema.node('paragraph')]),
      plugins: [
        keymap({
          Enter: splitBlock,
        }),
        keymap(baseKeymap),
      ] as Plugin[],
    });

    const view = new EditorView(editorRef.current, {
      state,
    });

    viewRef.current = view;

    return () => {
      view.destroy();
    };
  }, []);

  return (
    <div className={styles.editorContainer} ref={editorRef} />
  );
};

export default Editor;