import { useState } from "react";
import styles from "../rating/styles.module.css";
function Rating() {
  const ratingList = [
    "https://www.clipartmax.com/png/middle/297-2970338_rating-2-out-of-5-gold-stars.png",
    "https://www.clipartmax.com/png/middle/73-731815_stars-clipart-2-5-star-rating.png",
    "https://www.clipartmax.com/png/middle/67-676956_out-of-3-out-of-5-star-rating.png",
    "https://www.clipartmax.com/png/middle/67-676995_5-star-rating-png.png",
  ];
  const [ratingValue, setRatingValue] = useState(0);
  return (
    <div className={styles.ratingContainer}>
      <img
        className={styles.imgStars}
        src={ratingList[ratingValue]}
        alt="rating img"
      />
      <div className={styles.buttonContainer}>
        <button
          onClick={() => {
            setRatingValue(0);
          }}
        >
          Bad
        </button>
        <button
          onClick={() => {
            setRatingValue(1);
          }}
        >
          Acceptable
        </button>
        <button
          onClick={() => {
            setRatingValue(2);
          }}
        >
          Good
        </button>
        <button
          onClick={() => {
            setRatingValue(3);
          }}
        >
          Exellent
        </button>
      </div>
    </div>
  );
}
export default Rating;
