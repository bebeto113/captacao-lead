import React from 'react'
import Hero from './Hero'
import ProjectGallery from './ProjectGallery'
import Manifesto from './Manifesto'
import OfficeExcellence from './OfficeExcellence'
import AboutPaloma from './AboutPaloma'

const Home = () => {
    return (
        <div className='overflow-x-hidden'>
            <Hero />
            <ProjectGallery />
            <OfficeExcellence />
            <AboutPaloma />
            <Manifesto />
        </div>
    )
}

export default Home