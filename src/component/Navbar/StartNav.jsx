import { useEffect, useState, useContext } from "react";
import { Button, Container, Form, Nav, Navbar, InputGroup, Dropdown } from 'react-bootstrap';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import { FaShoppingCart } from "react-icons/fa";
import { MdFavoriteBorder } from "react-icons/md";
import { FcLike } from "react-icons/fc";

import './Nav.css';

import { CartContext } from "../CartShoping/CartContext";
import { FavoriteContext } from "../MyFavorites/FavoriteContext";
import { ThemeContext } from "./ThemeContext/ThemeContext";

const StartNav = () => {
    const [searchInput, setSearchInput] = useState("");
    const [allProducts, setAllProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [expanded, setExpanded] = useState(false);
    const [user, setUser] = useState(null);

    const { addToCart, removeFromCart, cartItems } = useContext(CartContext);
    const { favorites, addToFavorites, removeFromFavorites } = useContext(FavoriteContext);
    const { theme, toggleTheme } = useContext(ThemeContext);

    const isInCart = (id) => cartItems.some(item => item.id === id);
    const isFavorite = (id) => favorites.some(item => item.id === id);

    useEffect(() => {
        // جلب بيانات المستخدم من localStorage لو موجودة
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        // جلب المنتجات من API
        const getData = async () => {
            try {
                const res = await axios.get('https://fakestoreapi.com/products');
                setAllProducts(res.data);
                setFilteredProducts(res.data);
            } catch (err) {
                console.error("خطأ في جلب البيانات", err);
            }
        };
        getData();
    }, []);

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearchInput(value);
        const results = allProducts.filter(product =>
            product.title.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredProducts(results);
    };

    // دالة لتسجيل الخروج
    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        setExpanded(false);
        window.location.href = '/login'; // توجيه لصفحة تسجيل الدخول
    };

    return (
        <>
            <Navbar
                expanded={expanded}
                onToggle={setExpanded}
                fixed="top"
                expand="lg"
                className={`bg-body-tertiary ${theme === 'dark' ? 'navbar-dark bg-dark' : ''}`}
            >
                <Container>
                    <Navbar.Brand as={Link} to="/" onClick={() => {
                        window.scrollTo(0, 0);
                        setExpanded(false);
                    }}>Cart App</Navbar.Brand>
                    <Navbar.Toggle aria-controls="navbarScroll" />
                    <Navbar.Collapse id="navbarScroll">
                        <Nav className="mx-auto my-2 my-lg-0" navbarScroll>
                            <Nav.Link as={Link} to="/" onClick={() => {
                                window.scrollTo(0, 0);
                                setExpanded(false);
                            }}>Home</Nav.Link>
                            <Nav.Link as={Link} to="/products" onClick={() => {
                                window.scrollTo(0, 0);
                                setExpanded(false);
                            }}>All Products</Nav.Link>
                        </Nav>

                        {/* search bar */}
                        <InputGroup className="ms-3 me-3" style={{ maxWidth: "300px" }}>
                            <Form.Control
                                placeholder="ابحث عن منتج..."
                                value={searchInput}
                                onChange={handleSearch}
                            />
                        </InputGroup>

                        <Nav className="ms-auto align-items-center">

                            {/* Cart icon */}
                            <Nav.Link as={Link} to="/cart" className="position-relative" onClick={() => setExpanded(false)}>
                                <FaShoppingCart className="FcLike" size={30} />
                                {cartItems.length > 0 && (
                                    <span className="badge position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                        {cartItems.length}
                                    </span>
                                )}
                            </Nav.Link>

                            {/* Favorites icon */}
                            <Nav.Link as={Link} to="/cartlove" className="position-relative" onClick={() => setExpanded(false)}>
                                <FcLike className="FcLike" size={30} />
                                {favorites.length > 0 && (
                                    <span className="badge position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                        {favorites.length}
                                    </span>
                                )}
                            </Nav.Link>

                            {/* Theme toggle */}
                            <Button
                                variant="outline-secondary"
                                className="ms-2"
                                onClick={toggleTheme}
                                title="تبديل الثيم"
                            >
                                {theme === "light" ? "☀️" : "🌙"}
                            </Button>

                            {/* User dropdown or login/register */}
                            {user ? (
                                <Dropdown align="end" onToggle={() => setExpanded(false)} className="ms-3">
                                    <Dropdown.Toggle
                                        variant="light"
                                        id="dropdown-user"
                                        className="d-flex align-items-center border-0 bg-transparent"
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <img
                                            src={user.image}
                                            alt={user.name}
                                            style={{ width: '35px', height: '35px', borderRadius: '50%', marginRight: '8px' }}
                                        />
                                        <span style={{ color: theme === 'dark' ? '#fff' : '#000' }}>
                                            {user.name}
                                        </span>
                                    </Dropdown.Toggle>

                                    <Dropdown.Menu>
                                        <Dropdown.Item as={Link} to="/profile" onClick={() => setExpanded(false)}>
                                            الملف الشخصي
                                        </Dropdown.Item>
                                        <Dropdown.Divider />
                                        <Dropdown.Item onClick={handleLogout}>
                                            تسجيل الخروج
                                        </Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            ) : (
                                <>
                                    <Nav.Link as={Link} to="/login" onClick={() => setExpanded(false)} className="ms-2">
                                        Login
                                    </Nav.Link>
                                    <Nav.Link as={Link} to="/register" onClick={() => setExpanded(false)} className="ms-2">
                                        Register
                                    </Nav.Link>
                                </>
                            )}

                        </Nav>
                    </Navbar.Collapse>
                    
                </Container>
            </Navbar>

            {/* Search results section */}
            {searchInput && (
                <Container style={{ marginTop: "100px" }}>
                    <Row>
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => (
                                <Col md={3} key={product.id} className="mb-4">
                                    <Card>
                                        <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
                                            <Card.Img
                                                variant="top"
                                                src={product.image}
                                                height="200"
                                                style={{ objectFit: 'contain' }}
                                            />
                                            <Card.Body>
                                                <Card.Title style={{ fontSize: "14px" }}>
                                                    {product.title.slice(0, 40)}
                                                </Card.Title>
                                                <Card.Title style={{ fontSize: "14px" }}>
                                                    $ {product.price}
                                                </Card.Title>
                                            </Card.Body>
                                        </Link>
                                        <div className="d-flex justify-content-between px-3 pb-3">
                                            <button
                                                className={`cart-btn ${isInCart(product.id) ? 'active' : ''}`}
                                                onClick={() =>
                                                    isInCart(product.id)
                                                        ? removeFromCart(product.id)
                                                        : addToCart(product)
                                                }
                                            >
                                                <FaShoppingCart />
                                            </button>

                                            <button
                                                className={`favorite-btn ${isFavorite(product.id) ? 'active' : ''}`}
                                                onClick={() =>
                                                    isFavorite(product.id)
                                                        ? removeFromFavorites(product.id)
                                                        : addToFavorites(product)
                                                }
                                            >
                                                <MdFavoriteBorder />
                                            </button>
                                        </div>
                                    </Card>
                                </Col>
                            ))
                        ) : (
                            <p>لا توجد منتجات مطابقة</p>
                        )}
                    </Row>
                </Container>
            )}
        </>
    );
};

export default StartNav;
