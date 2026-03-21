import Editor from './Editor/Editor';
import styles from './App.module.scss';

function App() {
  return (
    <div className={styles.appContainer}>
      <div className={styles.toolbar}>
        Панель инструментов
      </div>
      <div className={styles.editorZone}>
        <div className={styles.editorColumn}>
          <Editor />
        </div>
      </div>
    </div>
  );
}

export default App;
