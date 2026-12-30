import type { FC } from "react";
import { Quote, Star, Stethoscope } from "lucide-react";

interface Review {
  name: string;
  review: string;
  rating: number;
  doctor: string;
}

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const ReviewCard: FC<Review> = ({ name, review, rating, doctor }) => {
  const filledStars = Math.max(0, Math.min(5, Math.round(rating)));

  return (
    <article className="review-card">
      <header className="review-card__header">
        <span className="review-card__avatar" aria-hidden="true">
          {getInitials(name)}
        </span>
        <div className="review-card__identity">
          <h3 className="review-card__name">{name}</h3>
          <p className="review-card__doctor">
            <Stethoscope size={13} aria-hidden="true" />
            {doctor}
          </p>
        </div>
        <Quote className="review-card__mark" size={22} aria-hidden="true" />
      </header>

      <div className="review-card__stars">
        <span className="review-stars" role="img" aria-label={`Rated ${rating} out of 5 stars`}>
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              size={16}
              aria-hidden="true"
              className={index < filledStars ? "is-filled" : undefined}
            />
          ))}
        </span>
        <span className="review-card__score" aria-hidden="true">
          {rating}.0
        </span>
      </div>

      <p className="review-card__quote">“{review}”</p>
    </article>
  );
};

export default ReviewCard;
