'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

type StarRatingProps = {
  rating: number;
  onRatingChange?: (rating: number) => void;
  maxRating?: number;
  className?: string;
  iconSize?: number;
};

export function StarRating({
  rating,
  onRatingChange,
  maxRating = 5,
  className,
  iconSize = 20,
}: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState(0);

  const handleMouseMove = (index: number) => {
    if (!onRatingChange) return;
    setHoverRating(index + 1);
  };

  const handleMouseLeave = () => {
    if (!onRatingChange) return;
    setHoverRating(0);
  };

  const handleClick = (index: number) => {
    if (!onRatingChange) return;
    onRatingChange(index + 1);
  };

  const fullStars = Math.floor(hoverRating > 0 ? hoverRating : rating);

  return (
    <div className={cn('flex items-center gap-1 text-primary', className)}>
      {Array.from({ length: maxRating }).map((_, index) => (
        <Star
          key={index}
          size={iconSize}
          className={cn(
            'transition-colors',
            index < fullStars ? 'fill-current' : 'fill-transparent',
            onRatingChange ? 'cursor-pointer' : 'cursor-default'
          )}
          onMouseMove={() => handleMouseMove(index)}
          onMouseLeave={handleMouseLeave}
          onClick={() => handleClick(index)}
        />
      ))}
    </div>
  );
}
