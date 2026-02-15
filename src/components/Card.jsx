import React, { useState, useEffect } from "react";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { FaTrash, FaShoppingCart, FaPlus, FaMinus } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addProductToCart, updateCartItemQuantity, removeProductFromCart } from "../redux/cartSlice";
import { addProductToWishlist, removeProductFromWishlist } from "../redux/WishlistSlice";
import { getFallbackImage } from "../utils/imageLoader";
import { getFullImageUrl } from "../api";
import { toast } from "react-hot-toast";
import ProductModal from "./ProductModal";
import styles from "./Card.module.css";

const Card = React.forwardRef(({ post, isWishlistPage = false, onClick }, ref) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const dispatch = useDispatch();

  const wishlistItems = useSelector(state => state.wishlist.items);
  const cartItems = useSelector(state => state.cart.items);

  const isInWishlist = post ? wishlistItems.some(item => item.id === post._id) : false;
  const currentItem = post ? cartItems.find(item => item.id === post._id) : null;
  const quantity = currentItem ? currentItem.quantity : 0;

  const images = post?.images?.length > 0 ? post.images.map(getFullImageUrl) : [];
  const hasMultipleImages = images.length > 1;

  useEffect(() => {
    if (hasMultipleImages) {
      const interval = setInterval(() => {
        setCurrentImageIndex(prev => (prev + 1) % images.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [hasMultipleImages, images.length]);

  const price = post?.variants?.[0]?.price || 0;
  const brand = post?.brand || "Premium Tech";

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!post?.variants?.length) return;
    const firstVariant = post.variants[0];
    const safeImage = images[0] || getFallbackImage();

    dispatch(addProductToCart({
      ...post,
      id: post._id,
      price: firstVariant.price,
      image: safeImage,
      title: post.name,
      variantId: firstVariant._id,
      selectedColor: firstVariant.color,
      selectedSize: firstVariant.size
    }, 1));
    toast.success(`${post.name} added to cart!`);
  };

  const handleIncrement = (e) => {
    e.stopPropagation();
    if (currentItem) dispatch(updateCartItemQuantity(currentItem, quantity + 1));
  };

  const handleDecrement = (e) => {
    e.stopPropagation();
    if (currentItem) {
      if (quantity === 1) {
        dispatch(removeProductFromCart(currentItem));
      } else {
        dispatch(updateCartItemQuantity(currentItem, quantity - 1));
      }
    }
  };

  const toggleWishlist = (e) => {
    e.stopPropagation();
    const safeImage = images[0] || getFallbackImage();
    if (isInWishlist) {
      const wishlistItem = wishlistItems.find(item => item.id === post._id);
      if (wishlistItem) dispatch(removeProductFromWishlist(wishlistItem));
    } else {
      dispatch(addProductToWishlist({
        ...post,
        id: post._id,
        price,
        image: safeImage,
        title: post.name
      }));
    }
  };

  const handleRemoveFromWishlist = (e) => {
    e.stopPropagation();
    const wishlistItem = wishlistItems.find(item => item.id === post._id);
    if (wishlistItem) dispatch(removeProductFromWishlist(wishlistItem));
  };

  if (!post) return null;

  return (
    <>
      <div className={styles.card} data-aos="fade-up" onClick={onClick} ref={ref}>
        {isWishlistPage && (
          <button className={styles.removeWishlistButton} onClick={handleRemoveFromWishlist}>
            <FaTrash />
          </button>
        )}

        <div className={styles.imageWrapper}>
          <div className={styles.imageContainer}>
            {hasMultipleImages ? (
              <div
                className={styles.imageSlider}
                style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
              >
                {images.map((imgUrl, idx) => (
                  <img key={idx} src={imgUrl} alt={`${post.name}-${idx}`} className={styles.image} />
                ))}
              </div>
            ) : (
              <img src={images[0] || getFallbackImage()} alt={post.name} className={styles.image} />
            )}
          </div>

          <button className={styles.wishlistBtn} onClick={toggleWishlist}>
            {isInWishlist ? <AiFillHeart color="#ef4444" /> : <AiOutlineHeart />}
          </button>
        </div>

        <div className={styles.content}>
          <span className={styles.brand}>{brand}</span>
          <h3 className={styles.title} onClick={(e) => { e.stopPropagation(); setModalOpen(true); }}>
            {post.name}
          </h3>

          <div className={styles.footer}>
            <span className={styles.price}>₹{price.toLocaleString()}</span>

            {!isWishlistPage && (
              <div className={styles.actions}>
                {quantity === 0 ? (
                  <button className={styles.addToCartBtn} onClick={handleAddToCart}>
                    <FaShoppingCart size={14} />
                  </button>
                ) : (
                  <div className={styles.quantityControl}>
                    <button onClick={handleDecrement}><FaMinus size={10} /></button>
                    <span>{quantity}</span>
                    <button onClick={handleIncrement}><FaPlus size={10} /></button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <ProductModal post={post} isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
});

export default Card;
