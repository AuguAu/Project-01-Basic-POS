import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import SalesJournal from './pages/SalesJournal';
import { LayoutDashboard, ShoppingCart } from 'lucide-react'; 

function App() {
  return (
    <HashRouter>
      <nav>
        <div className="nav-brand">POS SYSTEM</div>
        <div className="nav-menu">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
          
          <NavLink 
            to="/sales" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            <ShoppingCart size={18} /> Sales Journal
          </NavLink>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/sales" element={<SalesJournal />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;