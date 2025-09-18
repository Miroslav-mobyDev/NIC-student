import React from "react";

const ExploreMarketplace = ({ onNFTClick }) => {
  const marketplaceData = [
    { id: 1, name: "Sun-Glass", price: "1.75",  img: "sun1.png" },
    { id: 2, name: "Sun-Glass", price: "1.75",  img: "top2.png" },
    { id: 3, name: "Sun-Glass", price: "1.75",  img: "top3.png" },
    { id: 4, name: "NuEvey", price: "1.25",  img: "top4.png" },
    { id: 5, name: "Sun-Glass", price: "1.75", img: "sun5.png" },
    { id: 6, name: "NuEvey", price: "1.25",  img: "top4.png" },
    { id: 7, name: "Sun-Glass", price: "1.75",  img: "top3.png" },
    { id: 8, name: "Sun-Glass", price: "1.75",  img: "top2.png" },
  ];

  return (
    <section className="marketplace">
      <h1 className="marketplace__title">Explore Marketplace</h1>

      <div className="marketplace__filters">
        <button className="marketplace__filter marketplace__filter--active">All</button>
        <button className="marketplace__filter">Category</button>
        <button className="marketplace__filter">Collection</button>
        <button className="marketplace__filter">Price</button>
      </div>

     <div className="marketplace__grid">
  {marketplaceData.map((item) => (
    <div key={item.id} className="topnft-list-el" onClick={() => onNFTClick && onNFTClick({...item, image: item.img, bid: item.price})} style={{ cursor: 'pointer' }}>
      <img className="topnft-img" src={item.img} alt={item.name} />
      <h3>{item.name}</h3>

      <div className="topnft-el-main">
        <div className="topnft-el-content">
          <span className="topnft-cbid">Current bid</span>
          <span className="topnft-bid">
            <svg width="16" height="17" viewBox="0 0 32 33" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.975 2.81445L7.76758 16.6029L15.975 21.5273L24.1824 16.6029L15.975 2.81445ZM7.76758 18.2444L15.975 29.7347L24.1824 18.2444L15.975 23.1688L7.76758 18.2444Z" fill="#141416"/>
            </svg>
            {item.price}
          </span>
        </div>
        <button className="btn-black btn" onClick={(e) => e.stopPropagation()}>
          <svg width="16" height="17" viewBox="0 0 32 33" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.975 2.81445L7.76758 16.6029L15.975 21.5273L24.1824 16.6029L15.975 2.81445ZM7.76758 18.2444L15.975 29.7347L24.1824 18.2444L15.975 23.1688L7.76758 18.2444Z" fill="white"/>
          </svg>
          Place BID
        </button>
      </div>
    </div>
  ))}
</div>

      <div className="marketplace__more">
        <a href="#">Explore All →</a>
      </div>
    </section>
  );
};

export default ExploreMarketplace;
