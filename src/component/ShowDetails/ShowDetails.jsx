import { useParams } from "react-router-dom";
import { useEffect, useState, useContext, useRef } from "react";
import axios from "axios";
import "./ShowDetails.css";

// 🛒 سلة الشراء
import { CartContext } from "../CartShoping/CartContext";
// 💖 المفضلة
import { FavoriteContext } from "../MyFavorites/FavoriteContext";

// 🎥 فيديو مودال
import ModalVideo from 'react-modal-video';
import 'react-modal-video/css/modal-video.css';

const ShowDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    //   const [quantity, setQuantity] = useState(1);
    const [capturedImage, setCapturedImage] = useState(null); // الصورة الملتقطة
    const [isOpen, setOpen] = useState(false); // فتح/إغلاق ModalVideo

    const videoRef = useRef(null); // للتحكم في الفيديو العادي

    const {
        addToCart,
        removeFromCart,
        cartItems,
        increaseQuantity,
        decreaseQuantity
    } = useContext(CartContext);

    const { favorites, addToFavorites, removeFromFavorites } = useContext(FavoriteContext);

    useEffect(() => {
        axios.get(`https://fakestoreapi.com/products/${id}`).then((res) => {
            setProduct(res.data);
        });
    }, [id]);

    if (!product) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "300px" }}>
                <div className="spinner-border text-primary" role="status"></div>
            </div>
        );
    }

    const isInCart = cartItems.some(item => item.id === product.id);
    const getCartQuantity = () => {
        const item = cartItems.find(item => item.id === product.id);
        return item ? item.quantity : 0;
    };

    const isFavorite = favorites.some(item => item.id === product.id);

    // 🟢 دالة أخذ صورة من الفيديو
    const captureImage = () => {
        const video = videoRef.current;
        if (!video) return;
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataURL = canvas.toDataURL("image/png");
        setCapturedImage(dataURL);
        video.pause(); // إيقاف الفيديو عند أخذ الصورة
    };

    return (
        <div className="container show-details-container">
            <div className="row">

                {/* ===== عمود الصورة والفيديو ===== */}
                <div className="col-md-5 position-relative d-flex flex-column align-items-center">

                    {/* صورة المنتج */}
                    <img
                        src={product.image}
                        alt={product.title}
                        className="show-details-image mb-3"
                    />

                    {/* الفيديو العادي مع أيقونة الشوت اسكرين */}
                    <div className="video-wrapper position-relative">
                        <video
                            ref={videoRef}
                            src="/VID20240727191614.mp4"
                            controls
                            className="show-details-video"
                        ></video>

                        {/* أيقونة الشوت اسكرين داخل الفيديو */}
                        <div className="camera-icon" onClick={captureImage} title="التقط صورة">
                            📸
                        </div>

                        {/* الصورة الملتقطة تظهر فوق الفيديو */}
                        {capturedImage && (
                            <div className="captured-image-overlay">
                                <img src={capturedImage} alt="Captured" />
                                <div className="overlay-buttons mt-2 d-flex gap-2">
                                    <a href={capturedImage} download={`product-${product.id}.png`} className="btn btn-success">
                                        ⬇️ تنزيل
                                    </a>
                                    <button
                                        className="btn btn-primary"
                                        onClick={() =>
                                            navigator.share
                                                ? navigator.share({ title: product.title, url: capturedImage })
                                                : alert("المشاركة غير مدعومة")
                                        }
                                    >
                                        🔗 مشاركة
                                    </button>
                                    <button className="btn btn-danger" onClick={() => setCapturedImage(null)}>
                                        ❌ إغلاق
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>



                    {/* ModalVideo */}
                    <ModalVideo
                        channel="custom"
                        isOpen={isOpen}
                        url="/VID20240727191614.mp4"
                        onClose={() => setOpen(false)}
                        autoplay

                    />

                </div>

                {/* ===== عمود التفاصيل ===== */}
                <div className="col-md-7">
                    <h2 className="show-details-title">{product.title}</h2>
                    <p className="text-muted">{product.category}</p>
                    <h4 className="show-details-price">${product.price}</h4>
                    <p>{product.description}</p>

                    <div className="show-details-buttons mt-3 d-flex gap-3">
                        {!isInCart ? (
                            <button
                                className="btn btn-success"
                                onClick={() => addToCart(product, quantity)}
                            >
                                🛒 أضف إلى السلة
                            </button>
                        ) : (
                            <div className="d-flex align-items-center gap-2">
                                <button
                                    className="btn btn-danger"
                                    onClick={() => removeFromCart(product.id)}
                                >
                                    ❌ إزالة من السلة
                                </button>
                                <button
                                    className="btn btn-warning"
                                    onClick={() => decreaseQuantity(product.id)}
                                >
                                    -
                                </button>
                                <span>{getCartQuantity()}</span>
                                <button
                                    className="btn btn-success"
                                    onClick={() => increaseQuantity(product.id)}
                                >
                                    +
                                </button>

                            </div>
                        )}


                        <button
                            className={`btn ${isFavorite ? "btn-danger" : "btn-outline-danger"}`}
                            onClick={() =>
                                isFavorite
                                    ? removeFromFavorites(product.id)
                                    : addToFavorites(product)
                            }
                        >
                            ❤️ {isFavorite ? "إزالة من المفضلة" : "مفضلة"}
                        </button>
                        {/* ✅ زر فتح ModalVideo */}
                        <button className="btn btn-info mt-2" onClick={() => setOpen(true)}>
                            ▶️ مشاهدة الفيديو بالحجم الكبير
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ShowDetails;
