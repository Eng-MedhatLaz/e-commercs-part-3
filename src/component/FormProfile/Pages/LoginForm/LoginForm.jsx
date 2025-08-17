import { useState } from 'react';
import { Form, Button, Container, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './LoginForm.css'; // ← استدعاء ملف CSS

const LoginForm = () => {
    const navigate = useNavigate();

    const [input, setInput] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        const storedUser = JSON.parse(localStorage.getItem('registeredUser'));

        if (
            storedUser &&
            (storedUser.email === input || storedUser.phone === input) &&
            storedUser.password === password
        ) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('user', JSON.stringify(storedUser));
            navigate('/');
        } else {
            setError('❌ البريد الإلكتروني أو رقم الهاتف أو كلمة المرور غير صحيحة');
        }
    };

    return (
        <Container className="login-container">
            <h2 className="login-title">تسجيل الدخول</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>البريد الإلكتروني أو رقم الهاتف</Form.Label>
                    <Form.Control
                        type="text"
                        required
                        onChange={(e) => setInput(e.target.value)}
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>كلمة المرور</Form.Label>
                    <Form.Control
                        type="password"
                        required
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </Form.Group>

                <Button type="submit" className="w-100 login-btn">دخول</Button>
            </Form>
        </Container>
    );
};

export default LoginForm;
