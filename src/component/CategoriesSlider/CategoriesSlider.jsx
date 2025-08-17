import { Col, Container, Row } from 'react-bootstrap';
import './CategoreSlide.css';
import Slider from "react-slick";

const CategoriesSlider = () => {
    const settings = {
        dots: true,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        pauseOnHover: true
    };
    return (
        <Container>
            <Row>
                <Col>
                    <div className="text-category d-flex align-items-center">
                        <h3 className="py-4">Shop Popular</h3>
                        <h3 className="text-main px-2">Categories</h3>
                    </div>
                    <div className="slider-container">
                        <Slider {...settings}>
                            <div>
                                <div className="one">
                                    <img src="https://fresh-cart-react.vercel.app/assets/grocery-banner2-8c6794d6.jpeg" className="img-fluid" alt="" />
                                </div>
                            </div>
                            <div>
                                <div className="two">
                                    <img src="https://ecommerce.routemisr.com/Route-Academy-categories/1681511156008.png" className="img-fluid" alt="" />
                                </div>
                            </div>
                            <div>
                                <div className="three">
                                    <img src="https://ecommerce.routemisr.com/Route-Academy-categories/1681511121316.png" className="img-fluid" alt="" />
                                </div>
                            </div>
                            <div>
                                <div className="four">
                                    <img src="https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_.jpg" className="img-fluid" alt="" />
                                </div>
                            </div>
                            <div>
                                <div className="five">
                                    <img src="https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_.jpg" className="img-fluid" alt="" />
                                </div>
                            </div>
                            <div>
                                <div className="six">
                                    <img src="https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg" className="img-fluid" alt="" />
                                </div>
                            </div>
                        </Slider>
                    </div>
                </Col>
            </Row>
        </Container>

    );
}

export default CategoriesSlider;
