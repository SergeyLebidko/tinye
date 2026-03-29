import styles from './App.module.scss';
import Document from './components/Document/Document';
import Toolbar from './components/Toolbar/Toolbar';

function App() {
  return (
    <>
      <Toolbar />
      <div className={styles.appContainer}>
        <Document />
      </div>
    </>
  );
}

export default App;
