import React from "react";
import { useLocation } from "react-router-dom";

function NotFound() {
  const deployedURL = window.location.href;
  const location = useLocation();

  return (
    <div>
      <h1>Không tìm thấy trang</h1>
      <p>Đường dẫn {deployedURL} không tìm thấy trên máy chủ này.</p>
      <p>Đường dẫn {location.pathname} không tìm thấy trên máy chủ này.</p>
    </div>
  );
}

export default NotFound;
