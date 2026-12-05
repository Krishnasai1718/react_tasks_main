import "./Offer.css";

function Offers() {
  return (
    <section className="offers" id="offers">
      <div className="offer-content">
        <span className="offer-label">LIMITED TIME OFFER</span>

        <h2>
          Good food deserves
          <br />
          a great deal!
        </h2>

        <p>Enjoy 20% OFF on your first order.</p>

        <button className="offer-btn">
          Use code: FIRST20
        </button>
      </div>

      <div className="offer-emoji">
        <h2>20%</h2>
        <span>OFF</span>
      </div>
    </section>
  );
}

export default Offers;