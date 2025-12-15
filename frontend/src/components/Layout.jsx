import React from 'react';
import Navbar from './Navbar';
import ToastContainer from './Toast';

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className="container">{children}</main>
      <ToastContainer />
    </>
  );
}
