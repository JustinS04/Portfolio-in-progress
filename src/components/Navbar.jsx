import { NavLink, Link } from 'react-router-dom';

const navClass = ({ isActive }) =>
  isActive ? 'nav-links__item nav-links__item--active' : 'nav-links__item';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          Justin.
        </Link>
        <div className="nav-links">
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
          <NavLink to="/story" className={navClass}>
            Story
          </NavLink>
          <NavLink to="/work" className={navClass}>
            Work
          </NavLink>
          <NavLink to="/bets" className={navClass}>
            Bets
          </NavLink>
          <NavLink to="/hello" className={(p) => `${navClass(p)} nav-cta`.trim()}>
            Say Hello
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
