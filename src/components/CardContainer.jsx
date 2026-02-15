import React, { useRef, useEffect } from "react";
import Card from "./Card";
import styles from './Card.module.css';

const CardContainer = ({ posts, loading, title = "Products", isWishlistPage = false, onProductClick }) => {
  const containerRef = useRef(null);

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4" data-aos="fade-up">
        <h2 className="fw-bold m-0" style={{ borderLeft: '4px solid var(--accent)', paddingLeft: '1rem' }}>
          {typeof title === 'string' ? title : (title.name || 'Category')}
        </h2>
      </div>

      <div className={styles.cardContainerWrapper}>
        <div
          ref={containerRef}
          className={styles.cardContainer}
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {loading ? (
            <div className="w-100 text-center py-5">
              <p>Loading products...</p>
            </div>
          ) : posts && posts.length > 0 ? (
            posts.map((post, index) => (
              <Card
                key={`${post._id}-${index}`}
                post={post}
                isWishlistPage={isWishlistPage}
                onClick={() => onProductClick ? onProductClick(post) : null}
              />
            ))
          ) : (
            <div className="w-100 text-center py-5">
              <h3 className="text-muted">No items found in this category</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CardContainer;