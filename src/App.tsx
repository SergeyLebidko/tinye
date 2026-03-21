import Editor from './Editor/Editor';
import { useTheme } from './contexts/ThemeContext';
import styles from './App.module.scss';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.appContainer}>
      <div className={styles.toolbar}>
        <button onClick={toggleTheme}>
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
      <div className={styles.editorZone}>
        <Editor className={styles.editorColumn} />
      </div>
    </div>
  );
}

export default App;
