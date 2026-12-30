import { Outlet } from "react-router-dom";
import { Nav } from "../Component/Nav";

export const EditorLayout = () => (
  <>
    <Nav role="editor" />
    <Outlet />
  </>
);
