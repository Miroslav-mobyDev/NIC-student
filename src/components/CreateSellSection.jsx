import React from "react";

const CreateSellSection = () => {
  return (
    <section className="create-sell">
      <div className="create-sell__content">
        <h2 className="create-sell__title">Create and Sell NFTs</h2>
        <p className="create-sell__subtitle">World's Largest NFT Place</p>

        <div className="create-sell__actions">
          <button className="create-sell__btn create-sell__btn--primary">
            Explore More
          </button>
          <button className="create-sell__btn create-sell__btn--secondary">
            Sell Artwork
          </button>
        </div>
      </div>

      <div className="create-sell__image">
        <img src="sell1.png" alt="NFT artwork" />
      </div>
    </section>
  );
};

export default CreateSellSection;
