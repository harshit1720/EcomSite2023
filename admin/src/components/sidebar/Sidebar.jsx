import "./sidebar.css";
import {
  LineStyle,
  Timeline,
  PermIdentity,
  Storefront,
  MailOutline,
  DynamicFeed,
  ChatBubbleOutline,
  WorkOutline,
  Report,
} from "@material-ui/icons";
import AddIcon from '@material-ui/icons/Add';
import ShoppingCartOutlinedIcon from '@material-ui/icons/ShoppingCartOutlined';
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../Redux/Actions/userActions";
import ExitToAppIcon from '@material-ui/icons/ExitToApp';


export default function Sidebar() {

  const dispatch = useDispatch()

 

  const logoutHandler = (e) => {
    dispatch(logout())
    window.location.reload();
  };


  return (
    <div className="sidebar">
    <div className="heading">
      <h1>DASHBOARD</h1>
    </div>
      <div className="sidebarWrapper">
        <div className="sidebarMenu">
          <h3 className="sidebarTitle">Dashboard</h3>
          <ul className="sidebarList">
            <Link to="/" className="link">
            <li className="sidebarListItem active">
              <LineStyle className="sidebarIcon" />
              Home
            </li>
            </Link>
          </ul>
        </div>
        <div className="sidebarMenu">
          <h3 className="sidebarTitle">Quick Menu</h3>
          <ul className="sidebarList">
            <Link to="/users" className="link">
              <li className="sidebarListItem">
                <PermIdentity className="sidebarIcon" />
                Users
              </li>
            </Link>
            <Link to="/products" className="link">
              <li className="sidebarListItem">
                <Storefront className="sidebarIcon" />
                Products
              </li>
            </Link>
            <Link to="/newproduct" className="link">

            <li className="sidebarListItem">
              <AddIcon className="sidebarIcon" />
              Add Product
            </li>
            </Link>
            <Link to="/order" className="link">

            <li className="sidebarListItem">
              <ShoppingCartOutlinedIcon className="sidebarIcon" />
             Orders
            </li>
            </Link>
          </ul>
        </div>
        <div className="logout">
        <Link onClick={logoutHandler}>
          <ExitToAppIcon ></ExitToAppIcon>
          
        Logout
        </Link>
        </div>
      </div>
    </div>
  );
}
