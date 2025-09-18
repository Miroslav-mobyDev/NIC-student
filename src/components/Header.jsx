function Header() {
  return (
    <div className="header">
      <div className="header-left">
        <img src="Logo.svg" alt="Logo" />
        <nav className="header-navigation">
          <a>Discover</a>
          <a>Creators</a>
          <a>Sell</a>
          <a>Stats</a>
        </nav>
      </div>

      <div className="header-block">
        <input
          className="header-input"
          placeholder="Search Art Work / Creator"
        />
        <button className="header-button">Connect Wallet</button>
      </div>
    </div>
  );
}

export default Header;
