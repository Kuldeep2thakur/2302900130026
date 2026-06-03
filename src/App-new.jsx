import { NotificationProvider } from './context/NotificationContext';
import Dashboard from './pages/Dashboard/Dashboard';
import './styles/global.css';
import './styles/variables.css';
import './App.css';

function App() {
  return (
    <NotificationProvider>
      <div className="app">
        <Dashboard />
      </div>
    </NotificationProvider>
  );
}

export default App;
