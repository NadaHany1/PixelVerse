import React from "react";

import Image from "next/image";

interface PersonCardProps {
  img?: string;
  name?: string;
  role?: string;
}

const PersonCard = ({
  img = "/persons/person_2.jpg",
  name = "actor_1",
  role = "actor",
}: PersonCardProps) => {
  return (
    <div className="relative w-30 md:w-32 lg:w-40 h-50 md:h-60 min-h-auto flex flex-col items-center rounded-lg overflow-hidden shrink-0 snap-start shadow-md shadow-gray-500 group">
      {/* image container */}
      <div className="relative w-full h-[60%] overflow-hidden">
        <Image
          src={img}
          alt={role}
          fill
          sizes="20"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      {/* text container */}
      <div className="h-[40%] w-full p-2">
        <p className="text-white text-md lg:text-lg font-semibold">{name}</p>
        <p className="text-sm lg:text-md">{role}</p>
      </div>
    </div>
    // <div>
    //   <p className="text-red-400">{name}</p>
    // </div>
  );
};

export default PersonCard;
