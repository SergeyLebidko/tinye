import classNames from 'classnames';
import { baseKeymap, splitBlock } from 'prosemirror-commands';
import { keymap } from 'prosemirror-keymap';
import { EditorState, type Plugin } from 'prosemirror-state';
import { EditorView } from 'prosemirror-view';
import { type FC, useEffect, useRef } from 'react';

import styles from './Editor.module.scss';
import { schema } from './schema';

type Props = {
  className?: string;
}

const Editor: FC<Props> = ({ className }) => {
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
      dispatchTransaction(transaction) {
        if (!viewRef.current) return;

        const newState = viewRef.current.state.apply(transaction);
        viewRef.current.updateState(newState);
      },
    });

    viewRef.current = view;
    view.focus();

    return () => {
      view.destroy();
    };
  }, []);

  return (
    <div
      className={classNames(styles.editorContainer, className)}
      ref={editorRef}
    />
  );
};

export default Editor;