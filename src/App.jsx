import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import TopNFT from './components/TopNFT'
import Collection from './components/Collection'
import ExploreMarketplace from './components/ExploreMarketplace'
import FAQSection from './components/FAQSection'
import CreateSellSection from './components/CreateSellSection'
import Footer from './components/Footer'
import ProductDetail from './components/ProductDetail'


function App() {
  const [selectedNFT, setSelectedNFT] = useState(null);

  const handleNFTClick = (nft) => {
    setSelectedNFT(nft);
  };

  const handleBackToHome = () => {
    setSelectedNFT(null);
  };

  if (selectedNFT) {
    return (
      <div className='app-container'>
        <Header></Header>
        <ProductDetail nft={selectedNFT} onBack={handleBackToHome}></ProductDetail>
        <Footer></Footer>
      </div>
    );
  }

  return (
    <div className='app-container'>
      <Header></Header>
      <Hero></Hero>
      <TopNFT onNFTClick={handleNFTClick}></TopNFT>
      <Collection></Collection>
      <ExploreMarketplace onNFTClick={handleNFTClick}></ExploreMarketplace>
      <FAQSection></FAQSection>
      <CreateSellSection></CreateSellSection>
      <Footer></Footer>
    </div>
  )
}

export default App
