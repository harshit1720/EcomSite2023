import "./featuredInfo.css";
import { ArrowDownward, ArrowUpward } from "@material-ui/icons";

export default function FeaturedInfo() {
  return (
    <div className="featured">
      <div className="featuredItem">
        <span className="featuredTitle">Total Sales</span>
        <div className="featuredMoneyContainer">
          <span className="featuredMoney">$22,415</span>
        </div>
      </div>
      <div className="featuredItem">
        <span className="featuredTitle">Total Products</span>
        <div className="featuredMoneyContainer">
          <span className="featuredMoney">120</span>
          
        </div>
      </div>
      <div className="featuredItem">
        <span className="featuredTitle">Total Order</span>
        <div className="featuredMoneyContainer">
          <span className="featuredMoney">25</span>
         
        </div>
      </div>
    </div>
  );
}
