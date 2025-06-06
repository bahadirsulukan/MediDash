import { NavLink } from 'react-router-dom';
import './Sidebar.css';
import logo from './logo.jpg'; // Assuming you have a logo image

export default function Sidebar() {
  return (
    <nav className="sidebar">
      <div className="logo">MediDash
        <img src={logo} alt="Logo" className="logo-img" />
      </div>
      <ul>
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => 'nav-btn' + (isActive ? ' active' : '')}
            end
          >
            <span role="img" aria-label="dashboard">🏠</span> Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/patients"
            className={({ isActive }) => 'nav-btn' + (isActive ? ' active' : '')}
          >
            <span role="img" aria-label="patients">👤</span> Patienten
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/appointments"
            className={({ isActive }) => 'nav-btn' + (isActive ? ' active' : '')}
          >
            <span role="img" aria-label="appointments">📅</span> Termine
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/invoices"
            className={({ isActive }) => 'nav-btn' + (isActive ? ' active' : '')}
          >
            <span role="img" aria-label="invoices">💸</span> Rechnungen
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/settings"
            className={({ isActive }) => 'nav-btn' + (isActive ? ' active' : '')}
          >
            <span role="img" aria-label="settings">⚙️</span> Einstellungen
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}