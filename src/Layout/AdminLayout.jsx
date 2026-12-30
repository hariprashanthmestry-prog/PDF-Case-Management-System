import { Outlet } from "react-router-dom";
import { Nav } from "../Component/Nav";

export const AdminLayout = () => (
  <>
    <Nav role="admin" />
    <Outlet />
  </>
);
