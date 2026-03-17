import React from 'react'
import Cards from './Cards'

const GallerySection = () => {
  return (
    <div className='max-w-7xl mx-auto flex flex-col'>
        <div className='flex flex-col justify-center text-center'>
            <h1 className='text-3xl md:text-5xl font-semibold text-blue-600 py-5'>Gallery of our classes</h1>
            <p className='text-gray-950'> We provide three classes with nine to twenty children each aged twelve months to six years of age.</p>

        </div>

    <Cards/>
    </div>
  )
}

export default GallerySection