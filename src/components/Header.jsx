function Header() {
  return (
    <header className="header">
      <div className="header-inner">

        <div className="brand">
          <div className="brand-icon">
            🌱
          </div>

          <div>
            <h2>AgriSense</h2>
            <span>AI Advisory</span>
          </div>
        </div>

        <nav className="nav">
          <a href="#advisory">Advisory</a>
          <a href="#history">History</a>
        </nav>

      </div>
    </header>
  );
}

export default Header;