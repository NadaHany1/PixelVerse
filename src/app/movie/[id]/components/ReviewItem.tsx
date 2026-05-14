import React from 'react'
import Image from 'next/image'

const ReviewItem = () => {
  return (
    <div className="w-full h-fit p-4 flex flex-col bg-black/20 rounded-lg gap-2">
      <div className='w-full h-12 flex flex-row gap-5'>
        {/* image container */}
        <div className="w-12 aspect-square rounded-full relative">
            <Image src={"/persons/person_1.jpg"} alt="Review image" fill className='object-fit w-full h-full rounded-full'/>
        </div>
        {/* username and date section */}
        <div className="w-full flex flex-col justify-center">
                <p className="text-white font-semibold text-sm">Username</p>
                <p className="text-white font-semibold text-sm">1/1/2020</p>
        </div>
      </div>
      {/* review content */}
      <div className="w-full h-fit min-h-fit p-2 flex flex-row">
        <p className="text-white font-semibold text-md">that is the most amazing movie i have ever seen</p>
      </div>
    </div>
  );
}

export default ReviewItem
