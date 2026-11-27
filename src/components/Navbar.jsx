function Navbar() {
    return (
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Frame home">
                  <span>FRAME.it<span className="brand-dot">.</span></span>
        </a>
  
        <nav className="nav-links">
          <a href="#home">HOME</a>
          <a href="#gallery">GALLERY</a>
          <a href="#footer">ABOUT</a>
        </nav>
      </header>
    );
  }
  
  export default Navbar;
  