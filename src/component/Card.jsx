import {
  FaWallet,
  FaArrowTrendUp,
  FaArrowTrendDown
} from "react-icons/fa6";

function Card({ title, amount }) {
  return (
    <div className="card">
      <div className="card-top">

  {title === "Balance" && <FaWallet />}

  {title === "Income" && (
    <FaArrowTrendUp />
  )}

  {title === "Expense" && (
    <FaArrowTrendDown />
  )}

  <h3>{title}</h3>

</div>
      <p>₹ {amount}</p>
    </div>
  );
}

export default Card;