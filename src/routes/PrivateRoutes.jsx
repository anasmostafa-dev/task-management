import React from "react";
import { Outlet } from "react-router-dom";

const PrivateRoutes = ({ allwoedRoles }) => {
  return <Outlet />;
};

export default PrivateRoutes;
