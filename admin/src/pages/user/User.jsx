import {
  CalendarToday,
  LocationSearching,
  MailOutline,
  PermIdentity,
  PhoneAndroid,
  Publish,
} from "@material-ui/icons";
import { Link } from "react-router-dom";
import "./user.css";
import { useEffect, useState } from "react";
import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";
import { useDispatch, useSelector } from "react-redux";
import { listUser } from "../../Redux/Actions/userActions";
import img from "../../images/user.jpg";

export default function User({ name, email }) {
  const dispatch = useDispatch();
  const userList = useSelector((state) => state.userList);

  const { loading, error, users } = userList;

  useEffect(() => {
    dispatch(listUser());
  }, [dispatch]);

  return (
    <div className="userDiv">
      <Sidebar />
      <div className="cardSec">
        {loading ? (
          loading
        ) : error ? (
          error
        ) : (
          <div className="overall-user">
            <div className="user-card">
              <div className="user-card1">
                {users.map((user) => (
                  <div key={user._id} className="user">
                    <div className="user-img">
                      <img src={img} alt="user" />
                    </div>
                    <h2 className="name">{user.name}</h2>
                    {user.isAdmin === true ? <p>Admin</p> : <p>Customer</p>}
                    <a href={`mailto:${user.email}`} className="email">
                      {user.email}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
