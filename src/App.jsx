// src/App.jsx
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'; // เปลี่ยน Link เป็น NavLink
import Dashboard from './pages/Dashboard';
import SalesJournal from './pages/SalesJournal';
// Import ไอคอนสวยๆ (ถ้ายังไม่ได้ลง ให้พิมพ์ npm install lucide-react)
import { LayoutDashboard, ShoppingCart } from 'lucide-react'; 

function App() {
  return (
    <BrowserRouter>
      <nav>
        <div className="nav-brand">POS SYSTEM</div>
        <div className="nav-menu">
          {/* Dashboard Link */}
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
          
          {/* Sales Journal Link */}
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
    </BrowserRouter>
  );
}

export default App;