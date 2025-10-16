import React from 'react';
import { Outlet } from 'react-router-dom';

const AdminRoute = () => {
  // For MVP, we are not checking for admin status.
  // In a real app, you would check for a user and admin status here.
  return <Outlet />;
};

export default AdminRoute;