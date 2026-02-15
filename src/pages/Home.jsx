import { useState, useEffect } from "react";
import { Container, Row, Col, Spinner, ProgressBar } from "react-bootstrap";
import "./Home.css";
import { useNavigate } from "react-router-dom";
import CardContainer from "../components/CardContainer";
import { Link } from "react-router-dom";
import { apiFetch } from "../api";

const carouselImages = [
  {
    id: 0,
    src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1200",
    alt: "Latest Tech Gadgets"
  },
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=1200",
    alt: "Premium Laptops"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1556656793-062ff987b50d?auto=format&fit=crop&q=80&w=1200",
    alt: "Smart Home Appliances"
  }
];

const Home = (props) => {
  const { searchQuery = "" } = props;
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  async function fetchProductData() {
    setLoading(true);
    try {
      const data = await apiFetch("/api/products/all");
      setProducts(data.data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchProductData();
  }, []);

  const groupedProducts = products.reduce((acc, product) => {
    const category = product.category?.name || "Uncategorized";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(product);
    return acc;
  }, {});

  const filterBySearch = (products) => {
    if (!searchQuery) return products;
    return products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase().trim())
    );
  };

  const handleShowMore = (category) => {
    navigate(`/products?category=${encodeURIComponent(category)}`);
  };

  return (
    <>
      <div className="mask flex-center py-5" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#fff' }}>
        <Container>
          <Row className="align-items-center">
            <Col
              md={7}
              xs={12}
              className="order-md-1 order-2"
              data-aos="fade-right"
              data-aos-delay="200"
            >
              <span className="carousel-title display-4">
                <strong>
                  <span style={{ color: "var(--accent)" }}>Welcome to</span>{" "}
                  <br />
                  ElectroMart{" "}
                </strong>
              </span>
              <p className="mt-2" style={{ fontSize: '1.2rem', color: '#94a3b8' }}>
                Your One-Stop Shop for Premium Mobiles, Laptops, and Home Appliances.
              </p>
              <div className="home-btn mt-4">
                <Link
                  to="/products"
                  className="btn p-3 px-5 rounded-pill shadow-lg"
                  style={{ backgroundColor: 'var(--accent)', color: '#fff', fontWeight: '600', textDecoration: 'none', transition: 'all 0.3s' }}
                  data-aos="zoom-in"
                  data-aos-delay="400"
                >
                  Explore Tech
                </Link>
              </div>
            </Col>

            <Col
              md={5}
              xs={12}
              className="order-md-2 order-1"
              data-aos="fade-left"
              data-aos-delay="300"
            >
              <div
                className="image-carousel shadow-2xl"
                style={{
                  position: "relative",
                  width: "100%",
                  borderRadius: "20px",
                  overflow: "hidden",
                  aspectRatio: "16/9",
                }}
              >
                {carouselImages.map((img, index) => (
                  <div
                    key={img.id}
                    className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      opacity: index === currentSlide ? 1 : 0,
                      transition: "opacity 0.8s ease-in-out",
                    }}
                  >
                    <img
                      src={img.src}
                      className="img-fluid"
                      alt={img.alt}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                ))}
                <div
                  className="carousel-dots"
                  style={{
                    position: "absolute",
                    bottom: "20px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    gap: "8px",
                    zIndex: 10,
                  }}
                >
                  {carouselImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      style={{
                        width: index === currentSlide ? "24px" : "8px",
                        height: "8px",
                        borderRadius: "4px",
                        border: "none",
                        background: index === currentSlide ? "var(--accent)" : "rgba(255,255,255,0.3)",
                        cursor: "pointer",
                        padding: 0,
                        transition: "all 0.3s"
                      }}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {loading ? (
        <div className="text-center py-5 w-100">
          <Spinner
            animation="border"
            style={{ color: "var(--accent)", width: '3rem', height: '3rem' }}
          />
          <p className="mt-3 text-muted">Loading the latest tech...</p>
        </div>
      ) : (
        <Container className="py-5">
          {Object.keys(groupedProducts).map((category) => {
            const categoryProducts = filterBySearch(groupedProducts[category]);
            const slicedProducts = categoryProducts.slice(0, 8);
            const hasMore = categoryProducts.length > 8;

            if (slicedProducts.length === 0) return null;

            return (
              <div key={category} className="mb-5">
                <CardContainer
                  posts={slicedProducts}
                  loading={loading}
                  title={category}
                />
                {hasMore && (
                  <div className="text-center mt-4">
                    <button
                      className="btn btn-outline-primary rounded-pill px-4"
                      onClick={() => handleShowMore(category)}
                    >
                      View All {category}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </Container>
      )}
    </>
  );
};

export default Home;