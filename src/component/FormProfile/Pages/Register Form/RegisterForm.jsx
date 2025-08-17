import { useState, useEffect } from 'react';
import { Form, Button, InputGroup, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './RegisterForm.css'

const RegisterForm = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        image: '',
        name: '',
        email: '',
        phone: '',
        password: '',
    });

    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageURL = URL.createObjectURL(file);
            setFormData(prev => ({
                ...prev,
                image: imageURL,
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // حفظ البيانات في localStorage
        localStorage.setItem('registeredUser', JSON.stringify(formData));

        alert('✅ تم التسجيل بنجاح! يمكنك الآن تسجيل الدخول.');

        navigate('/login'); // تحويل لصفحة اللوجين
    };

    return (
        <Container style={{ maxWidth: '500px', marginTop: '30px' }}>
            <h2 className="RegisterForm mb-4">تسجيل حساب جديد</h2>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>الصورة</Form.Label>
                    <Form.Control type="file" accept="image/*" onChange={handleImageChange} />
                </Form.Group>

                {formData.image && (
                    <div className=" mb-3 text-center">
                        <img className='img' src={formData.image} alt="معاينة" />
                    </div>
                )}

                <Form.Group className="mb-3">
                    <Form.Label>الاسم</Form.Label>
                    <Form.Control type="text" name="name" required onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>الإيميل</Form.Label>
                    <Form.Control type="email" name="email" required onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>كلمة المرور</Form.Label>
                    <InputGroup>
                        <Form.Control
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            required
                            onChange={handleChange}
                        />
                        <Button variant="outline-secondary" onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? '🙈' : '👁️'}
                        </Button>
                    </InputGroup>
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>رقم التليفون</Form.Label>
                    <Form.Control type="tel" name="phone" onChange={handleChange} />
                </Form.Group>

                <Button type="submit" className="w-100">تسجيل</Button>
            </Form>
        </Container>
    );
};

export default RegisterForm;
