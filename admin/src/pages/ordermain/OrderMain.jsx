import React, { useState } from "react";
import "./ordermain.css";
import { Pagination } from "@material-ui/lab";
import moment from "moment";
import Sidebar from "../../components/sidebar/Sidebar";

export const OrderMain = ({ orders }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(10);

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = orders.slice(indexOfFirstProduct, indexOfLastProduct);

  const totalPages = Math.ceil(orders.length / productsPerPage);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  return (
    <div className="ordersDiv">
      <Sidebar />
      <div className="ordersTableDiv">

      <table className="ordersTable">
  <thead className="tablesHeads">
    <tr>
      <th>Order ID</th>
      <th>Name</th>
      <th>Email</th>
      <th>Paid At</th>
      <th>Delivered</th>
      <th>Date</th>
      <th>Total</th>
    </tr>
  </thead>
  <tbody >
    {currentProducts.map((order) => (
      <tr key={order._id}>
        <td style={{border: "1px solid red", marginBottom:"20px"}}>{order._id}</td>
        <td>{order.user.name}</td>
        <td>{order.user.email}</td>
        <td>
          {order.isPaid ? (
            moment(order.paidAt).format("MMM DD YY")
          ) : (
            <span>Not Paid</span>
          )}
        </td>
        <td>
          {order.isDelivered ? (
            <span className="Delivered">Delivered</span>
          ) : (
            <span className="notDelivered">Not Delivered</span>
          )}
        </td>
        <td>{moment(order.createdAt).format("MMM Do YY")}</td>
        <td>₹ {order.totalPrice}</td>
      </tr>
    ))}
  </tbody>
</table>

        {totalPages > 1 && (
          <div className="pagination">
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={handlePageChange}
            />
          </div>
        )}
      </div>
      
    </div>
  );
};
