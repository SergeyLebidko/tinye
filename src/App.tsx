import Editor from './components/Editor/Editor';
import Toolbar from './components/Toolbar/Toolbar';
import styles from './App.module.scss';

function App() {
  return (
    <div className={styles.appContainer}>
      <Toolbar />
      <div className={styles.editorZone}>
        <Editor className={styles.editorColumn} />
      </div>
    </div>
  );
}

export default App;
