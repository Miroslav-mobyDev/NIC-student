import React from 'react';

const TopNFT = ({ onNFTClick }) => {
  
  const nftData = [
    { id: 1, image: "sun1.png", name: "Sun Glass", bid: "1.75", time: "07h 09m 12s" },
    { id: 2, image: "top2.png", name: "Sun Glass", bid: "1.75", time: "07h 09m 12s" },
    { id: 3, image: "top3.png", name: "Sun Glass", bid: "1.75", time: "07h 09m 12s" },
    { id: 4, image: "top4.png", name: "NuEvey", bid: "1.25", time: "19h 09m 12s" },
    { id: 5, image: "sun5.png", name: "NuEvey", bid: "1.25", time: "19h 09m 12s" }
  ];

  
  
  const recentViewedData = [
    { 
      id: 1, 
      image: "avatar1.png", 
      name: "Alex Ca.", 
      author: "Alexy", 
      volume: "8,456", 
      change: "+23,00%" 
    },
    { 
      id: 2, 
      image: "avatar2.png", 
      name: "Juliya S.", 
      author: "JuliyaS", 
      volume: "5,327", 
      change: "-32,01%" 
    }
  ];

  return (
    <div className="topnft">
      <h1>Weekly - Top NFT</h1>
      
      <div className="topnft-content">
        <div className="topnft-main">
          <ul className="topnft-list">
            {nftData.map((nft) => (
              <li key={nft.id} className="topnft-list-el" onClick={() => onNFTClick && onNFTClick(nft)} style={{ cursor: 'pointer' }}>
                <div className="topnft-img-container">
                  <img className='topnft-img' src={nft.image} alt={nft.name} />
                  <div className="topnft-timer">{nft.time}</div>
                </div>
                <h3>{nft.name}</h3>
                <div className="topnft-el-main">
                  <div className="topnft-el-content">
                    <span className='topnft-cbid'>Current bid</span>
                    <span className='topnft-bid'>
                      <svg width="16" height="17" viewBox="0 0 32 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15.975 2.81445L7.76758 16.6029L15.975 21.5273L24.1824 16.6029L15.975 2.81445ZM7.76758 18.2444L15.975 29.7347L24.1824 18.2444L15.975 23.1688L7.76758 18.2444Z" fill="#141416"/>
                      </svg>
                      {nft.bid}
                    </span>
                  </div>
                  <button className='btn-black btn' onClick={(e) => e.stopPropagation()}>
                    <svg width="16" height="17" viewBox="0 0 32 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M15.975 2.81445L7.76758 16.6029L15.975 21.5273L24.1824 16.6029L15.975 2.81445ZM7.76758 18.2444L15.975 29.7347L24.1824 18.2444L15.975 23.1688L7.76758 18.2444Z" fill="white"/>
                    </svg>
                    Place BID
                  </button>
                </div>
              </li>
            ))}
          </ul>
          
          <div className="topnft-navigation">
            <button className="nav-btn">←</button>
            <div className="nav-divider"></div>
            <button className="nav-btn">→</button>
          </div>
        </div>

        <div className='recent'>
          <h2>Recent Viewed</h2>
          {recentViewedData.map((item) => (
            <div key={item.id} className="recent-viewed-item">
              <img src={item.image} alt={item.name} />
              <div className="recent-item-info">
                <div className="recent-item-names">
                  <span className="recent-item-name">{item.name}</span>
                  <span className="recent-item-author">{item.author}</span>
                </div>
                <div className="recent-item-stats">
                  <span className="recent-item-volume"> {item.volume}</span>
                  <span className={`recent-item-change ${item.change.includes('+') ? 'positive' : 'negative'}`}>
                    {item.change}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopNFT;