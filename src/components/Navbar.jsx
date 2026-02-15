import { useState, useRef, useEffect } from "react";
import {
    FaSearch, FaShoppingCart,
    FaUser, FaSignInAlt, FaHeart, FaSignOutAlt,
    FaUserCircle, FaHistory
} from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { getFullImageUrl } from "../api";
import { toast } from "react-hot-toast";
import { Modal, Button } from "react-bootstrap";
import { apiFetch } from "../api";
import ProductModal from "./ProductModal";
import { clearCart } from "../redux/cartSlice";
import { clearWishlist } from "../redux/WishlistSlice";

const Navbar = ({ searchQuery: globalSearchQuery, setSearchQuery: setGlobalSearchQuery }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchResults, setSearchResults] = useState([]);
    const [showSearchResults, setShowSearchResults] = useState(false);
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [userName, setUserName] = useState("Guest");
    const [userImage, setUserImage] = useState(null);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const cart = useSelector((state) => state.cart);
    const wishlist = useSelector((state) => state.wishlist);
    const isUserLoggedIn = !!localStorage.getItem("token");

    const userButtonRef = useRef(null);
    const userDropdownRef = useRef(null);
    const mobileUserButtonRef = useRef(null);
    const mobileUserDropdownRef = useRef(null);
    const searchRef = useRef(null);

    useEffect(() => {
        if (isUserLoggedIn) {
            try {
                const userString = localStorage.getItem("user");
                const userData = JSON.parse(userString);
                const name = userData?.name || (userData?.firstName ? `${userData.firstName} ${userData.lastName || ''}`.trim() : userData?.email) || 'User';
                setUserName(name);
                const imgPath = userData?.profileImage || userData?.profilePic || userData?.profile_image || userData?.avatar || userData?.image || userData?.imageUrl || (Array.isArray(userData?.images) ? userData.images[0] : null) || null;
                if (imgPath) setUserImage(getFullImageUrl(imgPath)); else setUserImage(null);
            } catch (error) {
                setUserName("User");
                setUserImage(null);
            }
        } else {
            setUserName("Guest");
            setUserImage(null);
        }
    }, [isUserLoggedIn, location]);

    const handleLogoutConfirm = () => {
        setIsUserMenuOpen(false);
        setShowLogoutModal(true);
    };

    const handleLogout = () => {
        dispatch(clearCart());
        dispatch(clearWishlist());
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUserImage(null);
        setUserName('Guest');
        setShowLogoutModal(false);
        toast.success("Logged out successfully!");
        navigate("/login");
    };

    const menuItems = [
        { name: "Home", link: "/" },
        { name: "Shop", link: "/products" },
        { name: "About", link: "/about" },
        { name: "Contact", link: "/contact" },
    ];

    const handleSearch = (e) => {
        const query = e.target.value;
        setGlobalSearchQuery(query);
        const normalize = (str) => str.toLowerCase().replace(/\s/g, "");
        const normalizedQuery = normalize(query);
        if (normalizedQuery === "") {
            setSearchResults([]);
            setShowSearchResults(false);
            return;
        }
        const filtered = products.filter((product) => normalize(product.name).includes(normalizedQuery));
        setSearchResults(filtered);
        setShowSearchResults(true);
    };

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await apiFetch("/api/products/all");
                if (data && data.data) setProducts(data.data); else setProducts([]);
            } catch (error) {
                setProducts([]);
            }
        };
        fetchProducts();
    }, [location]);

    useEffect(() => {
        setIsUserMenuOpen(false);
        setShowSearchResults(false);
        setIsMenuOpen(false);
    }, [location]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                userButtonRef.current && !userButtonRef.current.contains(event.target) &&
                userDropdownRef.current && !userDropdownRef.current.contains(event.target) &&
                mobileUserButtonRef.current && !mobileUserButtonRef.current.contains(event.target) &&
                mobileUserDropdownRef.current && !mobileUserDropdownRef.current.contains(event.target) &&
                searchRef.current && !searchRef.current.contains(event.target)
            ) {
                setIsUserMenuOpen(false);
                setShowSearchResults(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const closeAllModals = () => {
        setIsModalOpen(false);
        setShowSearchResults(false);
        setGlobalSearchQuery("");
    };

    return (
        <>
            <nav
                className="navbar navbar-expand-lg navbar-dark shadow-sm"
                style={{
                    backgroundColor: "var(--primary)",
                    position: "sticky",
                    top: 0,
                    zIndex: 1005,
                    padding: "1rem 0"
                }}
            >
                <div className="container" >
                    <Link to="/" className="navbar-brand d-flex align-items-center" style={{ textDecoration: 'none' }}>
                        <span style={{
                            fontSize: '1.5rem',
                            fontWeight: '800',
                            color: '#fff',
                            letterSpacing: '-0.5px'
                        }}>
                            Electro<span style={{ color: 'var(--accent)' }}>Mart</span>
                        </span>
                    </Link>

                    <div className="d-flex align-items-center d-lg-none">
                        <div className="dropdown position-relative me-3">
                            <div
                                className="d-flex align-items-center"
                                style={{ cursor: 'pointer' }}
                                ref={mobileUserButtonRef}
                                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                            >
                                {userImage ? (
                                    <img src={userImage} alt="Profile" style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
                                ) : (
                                    <FaUserCircle className="text-white" style={{ fontSize: '1.5rem' }} />
                                )}
                            </div>
                            {isUserMenuOpen && (
                                <ul ref={mobileUserDropdownRef} className="dropdown-menu show user-dropdown dropdown-menu-end shadow-lg border-0">
                                    {isUserLoggedIn ? (
                                        <>
                                            <li><Link className="dropdown-item" to="/profile" onClick={() => setIsUserMenuOpen(false)}><FaUserCircle className="me-2" /> Profile</Link></li>
                                            <li><Link className="dropdown-item" to="/orderhistory" onClick={() => setIsUserMenuOpen(false)}><FaHistory className="me-2" /> Orders</Link></li>
                                            <li><hr className="dropdown-divider" /></li>
                                            <li><button className="dropdown-item text-danger" onClick={handleLogoutConfirm}><FaSignOutAlt className="me-2" /> Logout</button></li>
                                        </>
                                    ) : (
                                        <li><Link to="/login" className="dropdown-item" onClick={() => setIsUserMenuOpen(false)}><FaSignInAlt className="me-2" /> Login</Link></li>
                                    )}
                                </ul>
                            )}
                        </div>
                        <button className="navbar-toggler border-0" type="button" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            <span className="navbar-toggler-icon"></span>
                        </button>
                    </div>

                    <div className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`}>
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                            {menuItems.map((item) => (
                                <li key={item.name} className="nav-item">
                                    <Link to={item.link} className="nav-link text-light px-3" style={{ fontWeight: '500' }}>
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="d-flex align-items-center">
                            <form className="d-flex position-relative me-4 d-none d-md-flex" style={{ width: '250px' }}>
                                <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
                                    <FaSearch size={14} />
                                </span>
                                <input
                                    className="form-control ps-5 rounded-pill border-0"
                                    style={{ backgroundColor: 'var(--primary-light)', color: '#fff', fontSize: '0.9rem' }}
                                    type="search"
                                    placeholder="Search electronics..."
                                    value={globalSearchQuery}
                                    onChange={handleSearch}
                                />
                                {showSearchResults && globalSearchQuery.trim() && (
                                    <div ref={searchRef} className="bottom-search-results shadow-lg rounded-3 mt-2" style={{ zIndex: 1000, top: "100%", width: '100%', position: 'absolute', backgroundColor: '#fff' }}>
                                        {searchResults.length > 0 ? (
                                            searchResults.map((result) => (
                                                <div key={result._id} className="search-result-item p-2" style={{ cursor: "pointer", color: '#333' }} onClick={() => { setSelectedProduct(result); setIsModalOpen(true); }}>
                                                    {result.name}
                                                </div>
                                            ))
                                        ) : (
                                            <div className="p-2 text-danger">No results found</div>
                                        )}
                                    </div>
                                )}
                            </form>

                            <div className="d-flex align-items-center gap-3">
                                <button className="btn btn-link text-light p-0 position-relative" onClick={() => navigate("/wishlist")}>
                                    <FaHeart size={20} />
                                    {wishlist.itemCount > 0 && (
                                        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.6rem' }}>
                                            {wishlist.itemCount}
                                        </span>
                                    )}
                                </button>

                                <button className="btn btn-link text-light p-0 position-relative" onClick={() => navigate("/cart")}>
                                    <FaShoppingCart size={20} />
                                    {cart.itemCount > 0 && (
                                        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-info" style={{ fontSize: '0.6rem' }}>
                                            {cart.itemCount}
                                        </span>
                                    )}
                                </button>

                                <div className="dropdown d-none d-lg-block">
                                    <div className="d-flex align-items-center" style={{ cursor: 'pointer' }} ref={userButtonRef} onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}>
                                        <div className="d-flex align-items-center gap-2">
                                            {userImage ? (
                                                <img src={userImage} alt="Profile" style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
                                            ) : (
                                                <FaUserCircle size={24} />
                                            )}
                                            <span className="text-light small fw-medium">{userName}</span>
                                        </div>
                                    </div>
                                    {isUserMenuOpen && (
                                        <ul ref={userDropdownRef} className="dropdown-menu show dropdown-menu-end shadow-lg border-0 mt-3">
                                            {isUserLoggedIn ? (
                                                <>
                                                    <li><Link className="dropdown-item" to="/profile" onClick={() => setIsUserMenuOpen(false)}>Profile</Link></li>
                                                    <li><Link className="dropdown-item" to="/orderhistory" onClick={() => setIsUserMenuOpen(false)}>Orders</Link></li>
                                                    <li><hr className="dropdown-divider" /></li>
                                                    <li><button className="dropdown-item text-danger" onClick={handleLogoutConfirm}>Logout</button></li>
                                                </>
                                            ) : (
                                                <li><Link to="/login" className="dropdown-item" onClick={() => setIsUserMenuOpen(false)}>Login</Link></li>
                                            )}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
            <Modal show={showLogoutModal} onHide={() => setShowLogoutModal(false)} centered>
                <Modal.Header closeButton><Modal.Title>Confirm Logout</Modal.Title></Modal.Header>
                <Modal.Body>Are you sure you want to log out of ElectroMart?</Modal.Body>
                <Modal.Footer>
                    <Button variant="light" onClick={() => setShowLogoutModal(false)}>Cancel</Button>
                    <Button variant="danger" onClick={handleLogout}>Log Out</Button>
                </Modal.Footer>
            </Modal>
            <ProductModal post={selectedProduct} isOpen={isModalOpen} onClose={closeAllModals} />
        </>
    );
};

export default Navbar;