import "./userList.css";
import { useEffect, useState } from "react";
import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";
import { useDispatch, useSelector } from "react-redux";
import { listUser } from "../../Redux/Actions/userActions";
import User from "../user/User";
export default function UserList() {
  return (
    <>
      <Topbar />
      <Sidebar />

      <div className="card">
        <User />
      </div>
    </>
  );
}
