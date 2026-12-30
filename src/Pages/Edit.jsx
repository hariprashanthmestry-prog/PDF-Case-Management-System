import { Outlet } from "react-router-dom";
import Cards from "../Component/Cards";
import "./edit.css";

const Edit = () => {
  return (
    <>
      <div className="container">
        <Cards info="Total files :" />
        <Cards info=" Pending :" />
        <Cards info=" On Progress :" />
        <Cards info=" Completed :" />
      </div>
      <div className="search">
        <input type="text" placeholder="Search..." />
      </div>
      <Outlet />
    </>
  );
};

export default Edit;
