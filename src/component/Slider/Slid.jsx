import Slider from "react-slick";
import './slider.css';
const Slid = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
    };
    return (
        <div  className="container my-5 py-5">
            <Slider {...settings}>
                <div>
                    <div className="photo">
                        <img src="https://briansolis.com/wp-content/uploads/2022/01/eCommerce-Website-Components-photo.jpg" className="img-fluid" alt="" />
                    </div>

                </div>
                <div>
                    <div className="photo-one">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgv8Zzi508xHVNn96DvV61AlMMiBqtUIdUFg&s" className="photo-one" alt="" />
                    </div>

                </div>
                <div>
                    <div className="photo-two">
                        <img src="https://fresh-cart-react.vercel.app/assets/grocery-banner-fde0cc4b.jpeg"className="img-fluid" alt="" />
                    </div>

                </div>
                <div>
                    <div className="photo-three">
                        <img src="https://fresh-cart-react.vercel.app/assets/grocery-banner2-8c6794d6.jpeg" className="img-fluid" alt="" />
                    </div>

                </div>
                <div>
                    <div className="photo-four">
                        <img src="https://thumbor.forbes.com/thumbor/fit-in/900x510/https://www.forbes.com/advisor/wp-content/uploads/2022/08/Image_-_E-Commerce_Website_.jpeg.jpg" className="img-fluid" alt="" />
                    </div>

                </div>
                <div>
                    <div className="photo-five">
                        <img src="https://fresh-cart-react.vercel.app/assets/grocery-banner2-8c6794d6.jpeg" className="img-fluid" alt="" />
                    </div>

                </div>
            </Slider>
        </div>
    );
}

export default Slid;
