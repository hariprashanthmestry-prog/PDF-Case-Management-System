import { Outlet } from "react-router-dom";
import { Nav } from "../Component/Nav";

const UserLayout = () => (
  <>
    <Nav role="user" />
    <Outlet />
  </>
);

export default UserLayout;
