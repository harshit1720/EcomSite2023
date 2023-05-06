import "./widgetSm.css";
import { useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import { listUser } from "../../Redux/Actions/userActions";
import img from "../../images/user.jpg";

export default function WidgetSm({ name, email }) {
  const dispatch = useDispatch();
  const userList = useSelector((state) => state.userList);

  const { users } = userList;

  useEffect(() => {
    dispatch(listUser());
  }, [dispatch]);
  return (
    <div className="widgetSm">
      <span className="widgetSmTitle">New Join Members</span>
      {users && users.map((user) => (
        <ul className="widgetSmList">
          <li className="widgetSmListItem">
            <img
              src={img}
              alt=""
              className="widgetSmImg"
            />
            <div className="widgetSmUser">
              <span className="widgetSmUsername">{user.name}</span>
              <span className="widgetSmUserTitle">{user.email}</span>
            </div>
          
          </li>
        </ul>
      ))}
    </div>
  );
}
