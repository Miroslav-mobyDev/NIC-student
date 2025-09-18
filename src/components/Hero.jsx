function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1 className="hero-title">Discover And Create NFTs</h1>
        <p className="hero-subtitle">
          Discover, Create and Sell NFTs on Our NFT Marketplace With Over
          Thousands Of NFTs And Get a <strong>$20 bonus</strong>.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-black">Explore More</button>
          <button className="btn btn-outline">Create NFT</button>
        </div>
        <div className="hero-stats">
          <div>
            <h2>430K+</h2>
            <p>Art Works</p>
          </div>
          <div>
            <h2>159K+</h2>
            <p>Creators</p>
          </div>
          <div>
            <h2>87K+</h2>
            <p>Collections</p>
          </div>
        </div>
      </div>

     <div className="hero__right">
  <div className="hero__gallery">
    <img
      src="hero1.png"
      alt="Big NFT"
      className="hero__image hero__image--big"
    />
    <img
      src="hero2.png"
      alt="Small NFT"
      className="hero__image hero__image--small"
    />
    <img src="dots.png" className="hero__dots"></img>
    <img src="arrow2.svg" className="hero__arrow"></img>
  </div>

  <div className="topnft-navigation">
    <button className="nav-btn">←</button>
    <div className="nav-divider"></div>
    <button className="nav-btn">→</button>
  </div>
</div>


    </section>
  );
}

export default Hero;
