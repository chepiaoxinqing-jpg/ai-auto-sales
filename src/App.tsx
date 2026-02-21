import { ThemeProvider } from './contexts/ThemeContext';
import { Dashboard } from './components/Dashboard';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  );
}

export default App;
