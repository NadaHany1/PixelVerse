import React from 'react'
import ReviewItem from './ReviewItem'

const ReviewsSection = () => {
  return (
    <section className="w-[80%] m-auto py-10">
      <h2 className="text-white font-semibold text-xl md:text-2xl lg:text-4xl mb-4">
        Reviews
      </h2>
      {/* reviews container */}
      <div className="w-full h-[70vh] md:h-[50vh] max-h-fit flex flex-col gap-1 rounded-2xl overflow-y-auto no-scrollbar shadow-lg shadow-purple-700 ">
        {/* review item */}
        <ReviewItem />
        <ReviewItem />
        <ReviewItem />
        <ReviewItem />
        <ReviewItem />
        <ReviewItem />
        <ReviewItem />
        <ReviewItem />
      </div>
    </section>
  );
}

export default ReviewsSection
