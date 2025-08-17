// src/component/CartLove.jsx

import { useContext } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import { CartContext } from '../CartShoping/CartContext';
import { FavoriteContext } from './FavoriteContext';

const CartLove = () => {
    const { favorites, removeFromFavorites } = useContext(FavoriteContext);
    const { addToCart } = useContext(CartContext);

    return (
        <div style={{ marginTop: '100px' }}>
            <Container>
                <h2 className="mb-4 text-center">💖 المنتجات المفضلة</h2>

                {favorites.length === 0 ? (
                    <p className="text-center">لا توجد منتجات في المفضلة.</p>
                ) : (
                    <Row>
                        {favorites.map((product) => (
                            <Col md={3} key={product.id} className="mb-4">
                                <Card className="h-100">
                                    <Link to={`/product/${product.id}`}>
                                        <Card.Img
                                            variant="top"
                                            src={product.image}
                                            height="200"
                                            style={{ objectFit: 'contain', cursor: 'pointer' }}
                                        />
                                    </Link>
                                    <Card.Body>
                                        <Card.Title style={{ fontSize: '14px' }}>{product.title}</Card.Title>
                                        <Card.Text style={{ fontWeight: 'bold' }}>${product.price}</Card.Text>

                                        <div className="d-flex justify-content-between">
                                            {/* ❌ زر إزالة من المفضلة */}
                                            <Button
                                                variant="danger"
                                                onClick={() => removeFromFavorites(product.id)}
                                            >
                                                ❌ إزالة
                                            </Button>

                                            {/* 🛒 زر إضافة إلى السلة */}
                                            <Button
                                                variant="success"
                                                onClick={() => addToCart(product)}
                                            >
                                                🛒 للسلة
                                            </Button>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                )}
            </Container>
        </div>
    );
};

export default CartLove;
