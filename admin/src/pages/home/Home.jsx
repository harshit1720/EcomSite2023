import Chart from "../../components/chart/Chart";
import FeaturedInfo from "../../components/featuredInfo/FeaturedInfo";
import "./home.css";
import { userData } from "../../dummyData";
import WidgetSm from "../../components/widgetSm/WidgetSm";
import WidgetLg from "../../components/widgetLg/WidgetLg";
import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";
import { Navbar } from "../../components/navbar/Navbar";

export default function Home() {
  return (
   <div className="homeScreen">


      <Sidebar />
      <div className="home">

      <div>
          <FeaturedInfo />
        </div>
        <div>
          <Chart
            data={userData}
            title="User Analytics"
            grid
            dataKey="Active User"
          />
        </div>
        <div className="homeWidgets">
          <WidgetSm />
          <WidgetLg />
        </div>
      </div>
      </div>
    
  );
}
