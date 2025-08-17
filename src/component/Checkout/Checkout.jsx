import React, { useContext, useState } from 'react';
import { Container, Row, Col, Form, Button, Accordion, Card } from 'react-bootstrap';
import { CartContext } from '../CartShoping/CartContext';
import { useNavigate } from 'react-router-dom';
import './CheckOut.css';

const Checkout = () => {
  // const { cartItems, totalPrice } = useContext(CartContext);
  const { cartItems, getTotalPrice } = useContext(CartContext);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    coupon: '',
    paymentMethod: 'cash',
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
    transferNumber: '',
  });

  const [receiptImage, setReceiptImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setReceiptImage(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (['fawry', 'bank', 'vodafone'].includes(formData.paymentMethod)) {
      if (!formData.transferNumber) {
        alert('يرجى إدخال رقم التحويل أو رقم فودافون كاش.');
        return;
      }
      if (!receiptImage) {
        alert('يرجى رفع صورة إيصال الدفع.');
        return;
      }
    }

    const checkoutData = {
      ...formData,
      receiptImage: receiptImage ? URL.createObjectURL(receiptImage) : '',
      getTotalPrice,
      cartItems,
    };

    localStorage.setItem('checkoutData', JSON.stringify(checkoutData));
    navigate('/order-confirmation');
  };

  return (
    <Container className="checkout-container mt-4">
      <h2 className="mb-4 text-center">إتمام الطلب</h2>
      <Row>
        <Col md={8}>
          <Accordion alwaysOpen>
            {/* بيانات العميل */}
            <Accordion.Item eventKey="0" className="mb-3">
              <Accordion.Header>البيانات الشخصية</Accordion.Header>
              <Accordion.Body>
                <Form>
                  <Form.Group className="mb-3">
                    <Form.Label>الاسم</Form.Label>
                    <Form.Control type="text" name="name" onChange={handleChange} />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>الإيميل</Form.Label>
                    <Form.Control type="email" name="email" onChange={handleChange} />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>رقم الهاتف</Form.Label>
                    <Form.Control type="tel" name="phone" onChange={handleChange} />
                  </Form.Group>
                </Form>
              </Accordion.Body>
            </Accordion.Item>

            {/* بيانات الشحن */}
            <Accordion.Item eventKey="1" className="mb-3">
              <Accordion.Header>معلومات الشحن</Accordion.Header>
              <Accordion.Body>
                <Form>
                  <Form.Group className="mb-3">
                    <Form.Label>العنوان</Form.Label>
                    <Form.Control type="text" name="address" onChange={handleChange} />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>المدينة</Form.Label>
                    <Form.Control type="text" name="city" onChange={handleChange} />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>كود الخصم</Form.Label>
                    <Form.Control type="text" name="coupon" onChange={handleChange} />
                  </Form.Group>
                </Form>
              </Accordion.Body>
            </Accordion.Item>

            {/* الدفع */}
            <Accordion.Item eventKey="2" className="mb-3">
              <Accordion.Header>طريقة الدفع</Accordion.Header>
              <Accordion.Body>
                <Form>
                  <Form.Check
                    type="radio"
                    label="كاش عند الاستلام"
                    name="paymentMethod"
                    value="cash"
                    checked={formData.paymentMethod === 'cash'}
                    onChange={handleChange}
                  />
                  <Form.Check
                    type="radio"
                    label="بطاقة فيزا"
                    name="paymentMethod"
                    value="visa"
                    checked={formData.paymentMethod === 'visa'}
                    onChange={handleChange}
                  />
                  <Form.Check
                    type="radio"
                    label="  01284077353 فودافون كاش "
                    name="paymentMethod"
                    value="vodafone"
                    checked={formData.paymentMethod === 'vodafone'}
                    onChange={handleChange}
                  />
                  <Form.Check
                    type="radio"
                    label=" 01284077353 فوري"
                    name="paymentMethod"
                    value="fawry"
                    checked={formData.paymentMethod === 'fawry'}
                    onChange={handleChange}
                  />
                  <Form.Check
                    type="radio"
                    label="تحويل بنكي"
                    name="paymentMethod"
                    value="bank"
                    checked={formData.paymentMethod === 'bank'}
                    onChange={handleChange}
                    className="mb-3"
                  />

                  {/* لو Visa */}
                  {formData.paymentMethod === 'visa' && (
                    <>
                      <Form.Group className="mb-3">
                        <Form.Label>رقم الكارت</Form.Label>
                        <Form.Control type="text" name="cardNumber" onChange={handleChange} />
                      </Form.Group>
                      <Form.Group className="mb-3">
                        <Form.Label>اسم صاحب البطاقة</Form.Label>
                        <Form.Control type="text" name="cardHolder" onChange={handleChange} />
                      </Form.Group>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>تاريخ الانتهاء</Form.Label>
                            <Form.Control type="month" name="expiryDate" onChange={handleChange} />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>CVV</Form.Label>
                            <Form.Control type="text" name="cvv" onChange={handleChange} />
                          </Form.Group>
                        </Col>
                      </Row>
                    </>
                  )}

                  {/* لو Vodafone أو Fawry أو Bank */}
                  {['vodafone', 'fawry', 'bank'].includes(formData.paymentMethod) && (
                    <>
                      <Form.Group className="mb-3">
                        <Form.Label>رقم تم تحويلة</Form.Label> 
                        <Form.Control type="text" name="transferNumber" onChange={handleChange} />
                      </Form.Group>
                      <Form.Group className="mb-3">
                        <Form.Label>ارفع صورة إيصال الدفع</Form.Label>
                        <Form.Control type="file" accept="image/*" onChange={handleFileChange} />
                        {receiptImage && (
                          <img
                            src={URL.createObjectURL(receiptImage)}
                            alt="receipt"
                            width="100"
                            className="mt-2 border rounded"
                          />
                        )}
                      </Form.Group>
                    </>
                  )}
                </Form>
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Col>

        {/* ملخص الطلب */}
        <Col md={4}>
          <Card className="p-3">
            <h5 className="text-center mb-3">ملخص الطلب</h5>
            {cartItems.map((item, index) => (
              <div key={index} className="d-flex align-items-center mb-2">
                <img
                  src={item.image}
                  alt={item.title}
                  width="50"
                  height="50"
                  className="me-2 rounded"
                />
                <div>
                  <div>{item.title}</div>
                  <div>الكمية: {item.quantity}</div>
                  <div>السعر: {item.price} EGP</div>
                </div>
              </div>
            ))}
            <hr />
            {/* <h6>الإجمالي: {totalPrice} EGP</h6> */}
            <h6>الإجمالي: {getTotalPrice().toFixed(2)} EGP</h6>

            <Button variant="success" className="w-100 mt-3" onClick={handleSubmit}>
              تأكيد الطلب
            </Button>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Checkout;