"use client";

import { useState } from "react";

type Review = {
  author: string;
  location: string;
  title: string;
  comment: string;
};

const reviews: Review[] = [
  {
    author: "Maya R.",
    location: "Bend, Oregon",
    title: "Made it into the regular rotation",
    comment:
      "Thoughtful details, no fuss, and everything feels good to use outside.",
  },
  {
    author: "Jordan L.",
    location: "Bozeman, Montana",
    title: "Better than expected",
    comment:
      "Took it on a long weekend and it held up beautifully from trail to camp.",
  },
  {
    author: "Avery T.",
    location: "Asheville, North Carolina",
    title: "The little details count",
    comment:
      "Simple, comfortable, and clearly made by people who actually get outside.",
  },
  {
    author: "Sam K.",
    location: "Portland, Maine",
    title: "Already planning the next trip",
    comment:
      "A great everyday piece that feels right at home when the pavement ends.",
  },
];

export default function Reviews({ productName }: { productName: string }) {
  const [showAll, setShowAll] = useState(false);
  const visibleReviews = showAll ? reviews : reviews.slice(0, 2);

  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <div className="reviews__heading">
        <div>
          <p className="eyebrow">Good company</p>
          <h2 id="reviews-title">Notes from the trail.</h2>
        </div>
        <p className="reviews__summary">
          <strong>4.9</strong> average for {productName}
        </p>
      </div>
      <div className="reviews__list">
        {visibleReviews.map((review) => (
          <article className="review-card" key={review.author}>
            <span className="review-card__stars" aria-label="5 out of 5 stars">
              ★★★★★
            </span>
            <h3>{review.title}</h3>
            <p>{review.comment}</p>
            <span className="review-card__author">
              {review.author} · {review.location}
            </span>
          </article>
        ))}
      </div>
      <button
        className="reviews__toggle"
        type="button"
        aria-expanded={showAll}
        onClick={() => setShowAll((expanded) => !expanded)}
      >
        {showAll ? "Show fewer notes" : "Read all trail notes"}
      </button>
    </section>
  );
}
