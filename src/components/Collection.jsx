import React from 'react';


const Collection = () => {
  const collectionsData = [
  {
    id: 1,
    name: "Alex Cα.",
    author: "By Alex",
    image: "avatar1.png",
    volume: "♦ 8,456",
    change24h: "+ 27.78%",
    floorPrice: "♦ 3,5",
    owners: "2.2K",
    items: "500"
  },
  {
    id: 2,
    name: "Alex Cα.",
    author: "By Alex",
    image: "avatar2.png",
    volume: "♦ 4,780",
    change24h: "+ 27.78%",
    floorPrice: "♦ 7,9",
    owners: "3.4K",
    items: "900"
  },
  {
    id: 3,
    name: "Alex Cα.",
    author: "By Alex",
    image: "avatar1.png",
    volume: "♦ 8,456",
    change24h: "+ 27.78%",
    floorPrice: "♦ 3,5",
    owners: "2.2K",
    items: "500"
  },
  {
    id: 4,
    name: "Alex Cα.",
    author: "By Alex",
    image: "avatar2.png",
    volume: "♦ 4,780",
    change24h: "+ 27.78%",
    floorPrice: "♦ 7,9",
    owners: "3.4K",
    items: "900"
  }
];

  

  return (
    <div className="top-collections">
      <h1>Top Collection</h1>
      
      <div className="collections-table">
        <div className="table-header">
          <div className="header-cell">Collection</div>
          <div className="header-cell">Volume</div>
          <div className="header-cell">24h %</div>
          <div className="header-cell">Floor Price</div>
          <div className="header-cell">Owners</div>
          <div className="header-cell">Items</div>
        </div>
        
        {collectionsData.map((collection) => (
          <div key={collection.id} className="table-row">
            
            <div className="table-cell collection-cell">
             <img className='table-img' src= {collection.image}></img>
             <div className='table-profile'>
              <div className="collection-name">{collection.name}</div>
              <div className="collection-author">{collection.author}</div>
              </div>
            </div>
            <div className="table-cell">{collection.volume}</div>
            <div className="table-cell positive">{collection.change24h}</div>
            <div className="table-cell">{collection.floorPrice}</div>
            <div className="table-cell">{collection.owners}</div>
            <div className="table-cell">{collection.items}</div>
          </div>
        ))}
      </div>
      
      <button className="explore-btn">Explore All</button>
    </div>
  );
};

export default Collection;