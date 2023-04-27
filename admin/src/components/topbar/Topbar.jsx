import React, { useState } from "react";
import "./topbar.css";
import {
  NotificationsNone,
  Language,
  Settings,
  ExitToApp,
  PowerSettingsNew,
} from "@material-ui/icons";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../Redux/Actions/userActions";

export default function Topbar() {
  const [showMenu, setShowMenu] = useState(false);
  const dispatch = useDispatch()

 

  const logoutHandler = (e) => {
    dispatch(logout())
    window.location.reload();
  };

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <div className="topbar">
      <div className="topbarWrapper">
        <div className="topLeft">
          <span className="logo">Dashboard</span>
        </div>
        <div className="topRight">
          <div className="topbarIconContainer">
            <NotificationsNone />
            <span className="topIconBadge">2</span>
          </div>
          <div className="topbarIconContainer">
            <Language />
            <span className="topIconBadge">2</span>
          </div>
          <div className="topbarIconContainer">
            <Settings />
          </div>
          <div className="topbarIconContainer" onClick={toggleMenu}>
            <PowerSettingsNew />
          </div>
          {showMenu && (
            <div className="topbarMenu">
              <ul>
                <li >
                   Back
                </li>
                
              <Link onClick={logoutHandler}>

                <li >
                   Logout
                </li>
              </Link>
               
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
