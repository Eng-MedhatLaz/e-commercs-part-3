import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './Categoreitems.css';
const Categoreitems = () => {
    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(1);
    const itemsPerPage = 4;
    useEffect(() => {
        const getData = async () => {
            try {
                const res = await axios.get('https://fakestoreapi.com/products');
                setProducts(res.data);
            } catch (err) {
                console.error("خطأ في جلب البيانات", err);
            }
        };
        getData();
    }, []);
    // حساب بداية ونهاية المنتجات في الصفحة الحالية
    const indexOfLastItem = page * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentProducts = products.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(products.length / itemsPerPage);
    return (
        <div className='product'>
            <Container>
                <Row>
                    {currentProducts.map((product) => (
                        <Col md={3} key={product.id}>
                            <Card className='w-100 h-100 m-3 p-4'>
                                <Card.Img
                                    style={{ height: '200px', objectFit: 'contain' }}
                                    variant="top"
                                    src={product.image}
                                />
                                <Card.Body>
                                    <Card.Title style={{ fontSize: '13px' }}>{product.title}</Card.Title>
                                    <Card.Text>{product.category}</Card.Text>
                                    {/* <Button variant="primary">عرض المنتج</Button>  */}
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

                {/* أزرار التنقل */}
                <div className="d-flex justify-content-between align-items-center my-4">
                    <Button
                        variant="secondary"
                        onClick={() => setPage(prev => prev - 1)}
                        disabled={page === 1}
                    >
                        السابق
                    </Button>
                    <span>الصفحة {page} من {totalPages}</span>
                    <Button
                        variant="secondary"
                        onClick={() => setPage(prev => prev + 1)}
                        disabled={page === totalPages}
                    >
                        التالي
                    </Button>
                </div>
            </Container>
        </div>
    );
};

export default Categoreitems;