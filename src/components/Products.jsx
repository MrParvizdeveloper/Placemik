import "../styles/Products.css";

const ProductCard = ({ product }) => {
  const discount = 25;
  const oldPrice = product.price;
  const newPrice = Math.round(oldPrice * (1 - discount / 100));

  return (
    <div className="product-card">
      <span className="discount-badge">-{discount}%</span>

      <img src={product.image} alt={product.title} />

      <div className="price-row">
        <span className="new-price">{newPrice} ₽</span>
        <span className="old-price">{oldPrice} ₽</span>
      </div>

      <p className="product-title">{product.title}</p>

      <div className="rating-row">
        <span className="star">★</span>
        <span>4.9</span>
        <span className="reviews">14 отзывов</span>
      </div>

      <button className="add-to-cart-btn">В корзину</button>
    </div>
  );
};

export default ProductCard;