import styles from './App.module.scss';
import Document from './components/Document/Document';
import Toolbar from './components/Toolbar/Toolbar';
import { StoreProvider } from './stores/StoreProvider';

const AppContent = () => {
  return (
    <>
      <Toolbar />
      <div className={styles.appContainer}>
        <Document />
      </div>
    </>
  );
};

function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}

export default App;
