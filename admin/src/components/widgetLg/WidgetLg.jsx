import "./widgetLg.css";
import { Pagination } from "@material-ui/lab";
import moment from "moment";
import {useSelector} from "react-redux"
import { useState } from "react";

export default function WidgetLg() {

  const orderList = useSelector((state) => state.orderList)
  const {loading,error,orders = []} = orderList;

  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(10);
  const totalOrders = orders.length;
  console.log(totalOrders)
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = orders && orders.slice(indexOfFirstProduct, indexOfLastProduct);
const totalPages = orders && Math.ceil(orders.length / productsPerPage);

  const Button = ({ type }) => {
    return <button className={"widgetLgButton " + type}>{type}</button>;
  };
  return (
    <div className="widgetLg">
      <h3 className="widgetLgTitle">Latest transactions</h3>
      <table className="widgetLgTable">
        <thead>
          <tr className="widgetLgTr">
            <th className="widgetLgTh">Product ID</th>
            <th className="widgetLgTh">Date</th>
            <th className="widgetLgTh">Price</th>
          </tr>
        </thead>
        <tbody>
          {orders && currentProducts.map((order) => (
            <tr className="widgetLgTr" key={order._id}>
              <td className="widgetLgTd">{order._id}</td>
              <td className="widgetLgTd">{moment(order.createdAt).format("MMM Do YY")}</td>
              <td className="widgetLgTd">{order.totalPrice}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
