import Carousel from '@/components/Carousel'
import PersonCard from '@/components/PersonCard';
import React from 'react'

const CastSection = () => {
  return (
    <section className="w-full py-10 pl-[10vw]">
      <h2 className="text-white font-semibold text-xl md:text-2xl lg:text-4xl mb-2">Cast</h2>
      {/* carousel container */}
      <div className='w-[80vw]'>
        <Carousel>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
          <PersonCard/>
        </Carousel>
      </div>
    </section>
  );
}

export default CastSection
