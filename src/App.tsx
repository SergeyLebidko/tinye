import Toolbar from './components/Toolbar/Toolbar';
import styles from './App.module.scss';
import Document from './components/Document/Document';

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
