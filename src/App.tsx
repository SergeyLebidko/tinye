import styles from './App.module.scss';
import Document from './components/Document/Document';
import Toolbar from './components/Toolbar/Toolbar';

function App() {
  return (
    <div className={styles.appContainer}>
      <Toolbar />
      <div className={styles.editorZone}>
        <Document />
      </div>
    </div>
  );
}

export default App;
