import { useEffect, useState } from 'react';
import { Button, Card, Container, Image, ListGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const OrderConfirmation = () => {
    const navigate = useNavigate();
    const [orderData, setOrderData] = useState(null);

    useEffect(() => {
        const savedOrder = JSON.parse(localStorage.getItem('checkoutData'));
        if (savedOrder) {
            setOrderData(savedOrder);
        }
    }, []);

    const handleConfirmOrder = () => {
        const existingOrders = JSON.parse(localStorage.getItem('orders')) || [];
        const newOrder = {
            ...orderData,
            id: Date.now(),
            date: new Date().toLocaleString(),
        };

        localStorage.setItem('orders', JSON.stringify([...existingOrders, newOrder]));
        localStorage.removeItem('cart');
        localStorage.removeItem('checkoutData');

        alert('✅ مزيد');

        setTimeout(() => {
            navigate('/products');
        }, 1000); // هيديك ثانية قبل ما يحوّل
    };

    if (!orderData) return null;

    const {
        name,
        email,
        phone,
        address,
        city,
        coupon,
        paymentMethod,
        receiptImage,
        cartItems,
    } = orderData;

    return (
        <Container className="my-5">
            <h2 className="mb-4">تأكيد الطلب</h2>
            <Card>
                <Card.Body>
                    <h4>بيانات العميل</h4>
                    <p><strong>الاسم:</strong> {name}</p>
                    <p><strong>البريد:</strong> {email}</p>
                    <p><strong>رقم الهاتف:</strong> {phone}</p>
                    <p><strong>العنوان:</strong> {address}</p>
                    <p><strong>المدينة:</strong> {city}</p>
                    {coupon && <p><strong>كود الخصم:</strong> {coupon}</p>}
                    <p><strong>وسيلة الدفع:</strong> {paymentMethod}</p>

                    {receiptImage && (
                        <div className="mb-3">
                            <strong>صورة الإيصال:</strong><br />
                            <Image src={receiptImage} alt="Receipt" thumbnail style={{ maxWidth: '200px' }} />
                        </div>
                    )}

                    <hr />

                    <h4>المنتجات المطلوبة</h4>
                    <ListGroup className="mb-3">
                        {cartItems.map((item, index) => (
                            <ListGroup.Item key={index}>
                                {item.title} × {item.quantity} = {item.price * item.quantity} جنيه
                            </ListGroup.Item>
                        ))}
                    </ListGroup>

                    <h5>
                        الإجمالي:{" "}
                        {cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2)} جنيه
                    </h5>


                   

                    <Button variant="success" onClick={handleConfirmOrder}>
                        مزيد من تسوق
                    </Button>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default OrderConfirmation;
