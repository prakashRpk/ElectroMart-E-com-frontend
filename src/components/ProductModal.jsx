import React, { useState, useEffect, useMemo } from "react";
import { Modal, Button, Badge } from "react-bootstrap";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { FaShoppingCart, FaPlus, FaMinus, FaMicrochip, FaMemory, FaHdd } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addProductToCart, updateCartItemQuantity, removeProductFromCart } from "../redux/cartSlice";
import { addProductToWishlist, removeProductFromWishlist } from "../redux/WishlistSlice";
import { getFallbackImage } from "../utils/imageLoader";
import { getFullImageUrl } from "../api";
import { toast } from 'react-hot-toast';
import "./ProductModal.css";

const ProductModal = ({ post, isOpen, onClose }) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector(state => state.wishlist.items);
  const cartItems = useSelector(state => state.cart.items);

  const [selectedVariant, setSelectedVariant] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = useMemo(() => {
    if (!post?.images) return [getFallbackImage()];
    return post.images.map(getFullImageUrl);
  }, [post]);

  const isInWishlist = post ? wishlistItems.some(item => item.id === post._id) : false;

  useEffect(() => {
    if (isOpen && post?.variants?.length > 0) {
      setSelectedVariant(post.variants[0]);
      setCurrentImageIndex(0);
    }
  }, [isOpen, post]);

  const handleAddToCart = () => {
    if (!selectedVariant) return;

    dispatch(addProductToCart({
      ...post,
      id: post._id,
      price: selectedVariant.price,
      image: images[0],
      title: post.name,
      variantId: selectedVariant._id,
      selectedColor: selectedVariant.color,
      selectedRAM: selectedVariant.ram,
      selectedStorage: selectedVariant.storage
    }, 1));
    toast.success(`${post.name} added to cart!`);
  };

  const toggleWishlist = () => {
    if (isInWishlist) {
      const item = wishlistItems.find(i => i.id === post._id);
      if (item) dispatch(removeProductFromWishlist(item));
    } else {
      dispatch(addProductToWishlist({
        ...post,
        id: post._id,
        price: selectedVariant?.price || 0,
        image: images[0],
        title: post.name
      }));
    }
  };

  if (!post) return null;

  return (
    <Modal show={isOpen} onHide={onClose} size="xl" centered className="product-modal">
      <Modal.Body className="p-0">
        <div className="modal-grid">
          {/* Left: Image Gallery */}
          <div className="image-gallery">
            <div className="main-image-container">
              <img src={images[currentImageIndex]} alt={post.name} className="main-image" />
              <button className="wishlist-overlay" onClick={toggleWishlist}>
                {isInWishlist ? <AiFillHeart color="#ef4444" /> : <AiOutlineHeart />}
              </button>
            </div>
            {images.length > 1 && (
              <div className="thumbnails">
                {images.map((img, idx) => (
                  <div
                    key={idx}
                    className={`thumbnail ${idx === currentImageIndex ? 'active' : ''}`}
                    onClick={() => setCurrentImageIndex(idx)}
                  >
                    <img src={img} alt="thumbnail" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="product-info">
            <div className="info-header">
              <Badge bg="primary" className="mb-2">{post.brand || 'Premium'}</Badge>
              <h2 className="product-title">{post.name}</h2>
              <div className="price-tag">₹{selectedVariant?.price.toLocaleString()}</div>
            </div>

            <div className="specs-grid mt-4">
              <div className="spec-item">
                <FaMicrochip className="spec-icon" />
                <div className="spec-text">
                  <span className="spec-label">Processor</span>
                  <span className="spec-value">{post.specifications?.processor || 'N/A'}</span>
                </div>
              </div>
              <div className="spec-item">
                <FaMemory className="spec-icon" />
                <div className="spec-text">
                  <span className="spec-label">RAM</span>
                  <span className="spec-value">{selectedVariant?.ram}GB</span>
                </div>
              </div>
              <div className="spec-item">
                <FaHdd className="spec-icon" />
                <div className="spec-text">
                  <span className="spec-label">Storage</span>
                  <span className="spec-value">{selectedVariant?.storage}GB</span>
                </div>
              </div>
            </div>

            <div className="variant-selection mt-4">
              <h5>Select Configuration</h5>
              <div className="variant-list">
                {post.variants?.map((v, idx) => (
                  <button
                    key={idx}
                    className={`variant-btn ${selectedVariant?._id === v._id ? 'active' : ''}`}
                    onClick={() => setSelectedVariant(v)}
                  >
                    <div className="v-specs">{v.ram}GB / {v.storage}GB</div>
                    <div className="v-price">₹{v.price.toLocaleString()}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="description mt-4">
              <h5>About this item</h5>
              <p>{post.description}</p>
            </div>

            <div className="modal-actions mt-auto">
              <Button
                variant="primary"
                className="add-to-cart-btn w-100 py-3"
                onClick={handleAddToCart}
              >
                <FaShoppingCart className="me-2" /> Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default ProductModal;