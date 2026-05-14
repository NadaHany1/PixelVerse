import React from 'react'
import Image from 'next/image'
const MovieCard = () => {
  return (
    <div className='relative w-40 md:w-50 h-60 md:h-80 shrink-0 snap-start'>
      {/* image container */}
      <div className="relative w-full h-40 md:h-60 bg-gray-800 rounded-xl overflow-hidden">
        <Image src="/persons/person_5.jpeg" alt="Movie" fill className='object-cover'/>
      </div>
      {/* content container */}
      <div className="w-full h-20 pt-1">
        <h2 className="text-white text-lg font-semibold">Movie Title</h2>
        <p className="text-gray-400 text-sm">Release Date</p>
      </div>
    </div>
  )
}

export default MovieCard
