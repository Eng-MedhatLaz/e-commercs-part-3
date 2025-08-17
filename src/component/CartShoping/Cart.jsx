import { useContext, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Modal,
  Form,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import { CartContext } from "./CartContext";

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useContext(CartContext);

  const [address, setAddress] = useState("Giza, Egypt");
  const [showModal, setShowModal] = useState(false);
  const [newAddress, setNewAddress] = useState(address);

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleSaveAddress = () => {
    setAddress(newAddress);
    setShowModal(false);
  };

  return (
    <Container style={{ marginTop: "120px" }}>
      <h2 className="mb-4">🛒 سلة المشتريات</h2>

      {cartItems.length > 0 && (
        <Button variant="outline-danger" className="mb-4" onClick={clearCart}>
          🗑️ مسح كل المنتجات من السلة
        </Button>
      )}

      <Row>
        <Col md={9}>
          <Row>
            {cartItems.length > 0 ? (
              cartItems.map((item, index) => (
                <Col md={4} key={index} className="mb-4">
                  <Card>
                    <Link to={`/product/${item.id}`}>
                      <Card.Img
                        variant="top"
                        src={item.image}
                        height="200"
                        style={{ objectFit: "contain", cursor: "pointer" }}
                      />
                    </Link>

                    <Card.Body>
                      <Card.Title>{item.title.slice(0, 25)}</Card.Title>
                      <Card.Text>السعر: ${item.price}</Card.Text>
                      <Card.Text>الكمية: {item.quantity}</Card.Text>
                      <Card.Text className="fw-bold text-success">
                        السعر الكلي: ${(item.price * item.quantity).toFixed(2)}
                      </Card.Text>

                      <div className="d-flex justify-content-between mb-2">
                        <Button
                          variant="warning"
                          onClick={() => decreaseQuantity(item.id)}
                        >
                          -
                        </Button>
                        <Button
                          variant="success"
                          onClick={() => increaseQuantity(item.id)}
                        >
                          +
                        </Button>
                        <Button
                          variant="danger"
                          onClick={() => removeFromCart(item.id)}
                        >
                          إزالة
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))
            ) : (
              <p>لا توجد منتجات في السلة.</p>
            )}
          </Row>
        </Col>

        <Col md={3}>
          {cartItems.length > 0 && (
            <Card className="p-3">
              {/* ✅ عنوان الشحن */}
              <div className="mb-3">
                <h6 className="text-muted mb-1">Shopping to:</h6>
                <p className="fw-bold">{address}</p>
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={() => setShowModal(true)}
                >
                  Change address
                </Button>
              </div>

              <hr />
              <h5 className="mb-3">🧾 ملخص السلة</h5>
              <p>عدد المنتجات: {totalItems}</p>
              <p>إجمالي السعر: ${totalPrice.toFixed(2)}</p>
              <Link to="/checkout">
                <Button variant="primary" className="w-100 mt-2">
                  ✅ إتمام الطلب
                </Button>
              </Link>
            </Card>
          )}
        </Col>
      </Row>

      {/* ✅ Modal لتغيير العنوان */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>🧭 تغيير العنوان</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="formNewAddress">
              <Form.Label>العنوان الجديد</Form.Label>
              <Form.Control
                type="text"
                placeholder="ادخل العنوان الجديد"
                value={newAddress}
                onChange={(e) => setNewAddress(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            إلغاء
          </Button>
          <Button variant="primary" onClick={handleSaveAddress}>
            حفظ العنوان
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Cart;
