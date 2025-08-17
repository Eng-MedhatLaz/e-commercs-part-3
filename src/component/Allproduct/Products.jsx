// src/pages/Products.jsx

import { useEffect, useState, useContext } from 'react';
import { Col, Container, Row, Card } from 'react-bootstrap';
import axios from 'axios';
import { FaShoppingCart } from "react-icons/fa";
import { MdFavoriteBorder } from "react-icons/md";
import { Link } from 'react-router-dom'; // ✅ لإضافة لينك لصفحة ShowDetails
import './Products.css';

import { CartContext } from '../CartShoping/CartContext';         // 🛒 سلة الشراء
import { FavoriteContext } from '../MyFavorites/FavoriteContext'; // 💖 المفضلة

const Products = () => {
    const [products, setProducts] = useState([]);

    const { addToCart, removeFromCart, cartItems } = useContext(CartContext);
    const { favorites, addToFavorites, removeFromFavorites } = useContext(FavoriteContext);

    // ✅ جلب المنتجات من API
    useEffect(() => {
        const getData = async () => {
            try {
                const res = await axios.get('https://fakestoreapi.com/products');
                setProducts(res.data);
            } catch (err) {
                console.error("❌ خطأ في جلب البيانات", err);
            }
        };
        getData();
    }, []);

    // ✅ التحقق من وجود المنتج في السلة أو المفضلة
    const isInCart = (id) => cartItems.some(item => item.id === id);
    const isFavorite = (id) => favorites.some(item => item.id === id);

    return (
        <div className='Products'>
            <Container style={{ marginTop: "100px" }}>
                <Row>
                    {products.map((product) => (
                        <Col md={3} key={product.id} className="mb-4">
                            <Card className="h-100">
                                
                                {/* ✅ لينك للصورة يفتح صفحة ShowDetails */}
                                <Link to={`/product/${product.id}`}>
                                    <Card.Img
                                        variant="top"
                                        src={product.image}
                                        height="200"
                                        style={{ objectFit: 'contain' }}
                                    />
                                </Link>

                                <Card.Body>
                                    <Card.Title>{product.title.slice(0, 20)}</Card.Title>
                                    <Card.Text>{product.description.slice(0, 40)}...</Card.Text>
                                    <Card.Text style={{ fontWeight: 'bold' }}>
                                        ${product.price}
                                    </Card.Text>

                                    <div className="d-flex justify-content-between">
                                        {/* ✅ زر السلة */}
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

                                        {/* ✅ زر المفضلة */}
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
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default Products;
