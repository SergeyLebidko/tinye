import classNames from 'classnames';
import { observer } from 'mobx-react-lite';
import { type FC, useMemo } from 'react';

import { useStore } from '../../stores/useStore';
import BlockDragLayer from '../BlockDragLayer/BlockDragLayer';
import Editor from '../Editor/Editor';
import SlashMenu from '../SlashMenu/SlashMenu';
import { slashMenuPlugin, slashMenuPluginKey } from '../SlashMenu/SlashMenuPlugin';
import Title from '../Title/Title';
import styles from './Document.module.scss';

type Props = {
  className?: string;
}

const Document: FC<Props> = observer(({ className }) => {
  const { documentStore } = useStore();
  const editorPlugins = useMemo(() => [slashMenuPlugin], []);
  const slashMenuState = documentStore.state && slashMenuPluginKey.getState(documentStore.state);

  return (
    <>
      <div className={classNames(styles.documentContainer, className)} >
        <Title />
        <BlockDragLayer>
          <Editor className={styles.editorContainer} plugins={editorPlugins} />
        </BlockDragLayer>
      </div>
      {slashMenuState && <SlashMenu state={slashMenuState} />}
    </>
  );
});

export default Document;
