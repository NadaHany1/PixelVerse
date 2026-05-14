import React from 'react'
import Carousel from '@/components/Carousel'
import MovieCard from '@/components/MovieCard';

const SuggestionSection = () => {
  return (
    <section className="w-full py-10 pl-[10vw]">
      <h2 className="text-white font-semibold text-xl md:text-2xl lg:text-4xl mb-2">
        If you liked this movie, you might also like...
      </h2>
      <div className="w-[80vw]">
        <Carousel>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
          <MovieCard/>
        </Carousel>
      </div>
    </section>
  );
}

export default SuggestionSection
