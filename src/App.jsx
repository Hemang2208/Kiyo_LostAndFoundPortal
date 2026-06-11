import { NavLink, Route, Routes } from 'react-router-dom';
import { Bell, ClipboardList, Home, PlusCircle, Search } from 'lucide-react';
import heroImage from '../Kiyo_IIIT.jpeg';
import Dashboard from './pages/Dashboard.jsx';
import BrowseItems from './pages/BrowseItems.jsx';
import PostItem from './pages/PostItem.jsx';
import ItemDetails from './pages/ItemDetails.jsx';
import TrackStatus from './pages/TrackStatus.jsx';

const navItems = [
  { to: '/', label: 'Dashboard', icon: Home },
  { to: '/items', label: 'Search', icon: Search },
  { to: '/post', label: 'Post Item', icon: PlusCircle },
  { to: '/track', label: 'Track', icon: ClipboardList },
];

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/">
          <img src={heroImage} alt="" />
          <span>Kiyo</span>
        </NavLink>
        <nav className="main-nav" aria-label="Primary navigation">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')} end={to === '/'}>
              <Icon size={18} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <button className="icon-button" type="button" aria-label="Notifications">
          <Bell size={19} />
        </button>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/items" element={<BrowseItems />} />
          <Route path="/items/:id" element={<ItemDetails />} />
          <Route path="/post" element={<PostItem />} />
          <Route path="/track" element={<TrackStatus />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
