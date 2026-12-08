import { useState } from "react";
import {
  TEE_BLACK,
  TEE_BLACK_BACK,
  TEE_WHITE,
  TEE_WHITE_BACK,
} from "../data/assets";
import MediaImage from "./MediaImage";

const PRODUCTS = [
  {
    name: "SPIN Tee",
    color: "Black",
    image: TEE_BLACK,
    backImage: TEE_BLACK_BACK,
    rating: 4.9,
    reviews: 128,
  },
  {
    name: "SPIN Tee",
    color: "White",
    image: TEE_WHITE,
    backImage: TEE_WHITE_BACK,
    rating: 4.8,
    reviews: 96,
  },
];

function Star({ filled }) {
  return (
    <svg
      className={`star${filled ? " is-filled" : ""}`}
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path d="M8 1.3l2 4.1 4.5.7-3.3 3.2.8 4.5L8 11.7l-4 2.1.8-4.5-3.3-3.2 4.5-.7L8 1.3Z" />
    </svg>
  );
}

function Stars({ rating }) {
  const rounded = Math.round(rating);
  return (
    <span className="stars" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((index) => (
        <Star key={index} filled={index < rounded} />
      ))}
    </span>
  );
}

function ProductCard({ product }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <article className={`product-card${flipped ? " is-flipped" : ""}`}>
      <div className="product-media">
        <button
          className="product-flip"
          type="button"
          onClick={() => setFlipped((value) => !value)}
          aria-pressed={flipped}
          aria-label={`Show ${flipped ? "front" : "back"} of ${product.color} SPIN tee`}
        >
          <span className="product-flip-inner">
            <span className="product-face product-front">
              <MediaImage
                src={product.image}
                alt={`${product.color} SPIN tee, front`}
                fit="contain"
                position="50% 50%"
              />
            </span>
            <span className="product-face product-back">
              <MediaImage
                src={product.backImage}
                alt={`${product.color} SPIN tee, back`}
                fit="contain"
                position="50% 50%"
              />
            </span>
          </span>
          <span className="product-flip-badge">
            {flipped ? "FRONT" : "BACK"}
          </span>
        </button>
      </div>
      <div className="product-body">
        <div className="product-head">
          <h3>{product.name}</h3>
          <span className="product-color">{product.color}</span>
        </div>
        <div className="product-rating">
          <Stars rating={product.rating} />
          <span>
            {product.rating.toFixed(1)} ({product.reviews})
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Shop() {
  return (
    <section className="shop-section" id="shop">
      <div className="shop-panel">
        <div className="shop-inner">
          <header className="shop-head">
            <p className="shop-kicker">SPIN CLOTHING</p>
            <h2 className="shop-title">SHOP THE TEES</h2>
            <p className="shop-sub">
              Two everyday essentials, cut clean and built to move with you.
            </p>
          </header>

          <div className="shop-grid">
            {PRODUCTS.map((product) => (
              <ProductCard product={product} key={product.color} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
