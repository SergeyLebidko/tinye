import styles from './App.module.scss';
import Document from './components/Document/Document';
import Toolbar from './components/Toolbar/Toolbar';
import { StoreProvider } from './stores/StoreProvider';

function App() {
  return (
    <StoreProvider>
      <Toolbar />
      <div className={styles.appContainer}>
        <Document />
      </div>
    </StoreProvider>
  );
}

export default App;
