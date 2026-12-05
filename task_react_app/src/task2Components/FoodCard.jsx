import "./FoodCard.css";

function FoodCard(props) {
  return (
    <div className="food-card">
      <img src={props.image} alt={props.name} />
      <div className="food-info">
        <h3>{props.name}</h3>
        <div className="food-meta">
          <span className="food-price">₹{props.price}</span>
          <span className="food-rating">⭐ {props.rating}</span>
        </div>
        <button className="order-btn">Order Now</button>
      </div>
    </div>
  );
}

export default FoodCard;