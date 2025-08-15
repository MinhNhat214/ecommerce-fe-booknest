import React from "react";
import Header from "./Header";
import Nav from "./Nav";
import Footer from "./Footer";

export default function MainLayout({ children }) {
  return (
    <>
      <Header />
      <main style={{ padding: "2% 2%" }}>{children}</main>

      <Footer />
    </>
  );
}
