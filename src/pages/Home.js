import React from 'react'
import Hero from '../components/Hero'
// import Cards from '../components/Cards'
import FunLearning from '../components/FunLearning'
import BannerWithMap from '../components/BannerWithMap'
import MapSection from '../components/MapSection'
import KidsHero from '../components/KidsHero'
import GallerySection from '../components/GallerySection'

const Home = () => {
  return (
    <div>
        <Hero/>
        <KidsHero/>
        <GallerySection/>
        <FunLearning/>
        <BannerWithMap/>
        <MapSection/>
        
    </div>
  )
}

export default Home