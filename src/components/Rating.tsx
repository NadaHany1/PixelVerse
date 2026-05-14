"use client";
import React, { useState } from "react";
import { Star } from "lucide-react";

interface RatingProps {
  rating?: number;
  maxRating?: number;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
  showValue?: boolean;
  className?: string;
}

const Rating: React.FC<RatingProps> = ({
  rating = 0,
  maxRating = 10,
  size = "md",
  interactive = false,
  onRatingChange,
  showValue = true,
  className = "",
}) => {
  const [hoverRating, setHoverRating] = useState(0);
  const [currentRating, setCurrentRating] = useState(rating);

  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  const handleStarClick = (starValue: number) => {
    if (!interactive) return;
    
    const newRating = starValue;
    setCurrentRating(newRating);
    onRatingChange?.(newRating);
  };

  const handleStarHover = (starValue: number) => {
    if (!interactive) return;
    setHoverRating(starValue);
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    setHoverRating(0);
  };

  const renderStars = () => {
    const stars = [];
    const displayRating = hoverRating || currentRating;
    
    for (let i = 1; i <= maxRating / 2; i++) {
      const starValue = i * 2;
      const isFilled = displayRating >= starValue;
      const isHalfFilled = displayRating >= starValue - 1 && displayRating < starValue;
      
      stars.push(
        <div
          key={i}
          className="relative cursor-pointer"
          onClick={() => handleStarClick(starValue)}
          onMouseEnter={() => handleStarHover(starValue)}
          onMouseLeave={handleMouseLeave}
        >
          <Star
            className={`${sizeClasses[size]} ${
              isFilled
                ? "fill-purple-500 text-purple-500"
                : isHalfFilled
                ? "text-purple-500"
                : "text-gray-400"
            } transition-colors duration-200`}
          />
          {isHalfFilled && (
            <div className="absolute inset-0 overflow-hidden">
              <Star
                className={`${sizeClasses[size]} fill-purple-500 text-purple-500`}
                style={{ clipPath: 'inset(0 50% 0 0)' }}
              />
            </div>
          )}
        </div>
      );
    }
    
    return stars;
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center gap-1" onMouseLeave={handleMouseLeave}>
        {renderStars()}
      </div>
      {showValue && (
        <span className="text-sm font-medium text-gray-300">
          {currentRating.toFixed(1)}/{maxRating}
        </span>
      )}
    </div>
  );
};

export default Rating;
