import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <nav className="nav glass">
        {/* Logo with status indicator */}
        <div className="nav-logo">
          <span className="status-dot"></span>
          <span className="logo-text">SuperUserz</span>
        </div>

        {/* Navigation Links */}
        <ul className="nav-links">
          <li><a href="#products" className="nav-link">Products</a></li>
          <li><a href="#blogs" className="nav-link">Blogs</a></li>
        </ul>

        {/* Status Badge */}
        <div className="nav-status">
          <span className="status-badge">
            <span className="dot"></span>
            Online
          </span>
        </div>
      </nav>
    </header>
  );
};

export default Header;
