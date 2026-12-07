import React from "react";
import Navbar from "./Home/Navbar";
import Header from "./Home/Header";
import About from "./Home/About";
import Device from "./Home/Device";
import Age from "./Home/Age";
import Download from "./Home/Download";
import Apped from "./Home/Apped";
import Footer from "./Home/Footer";
import Cart from "./Cart";
import { CartProvider } from "react-use-cart";

function App() {
  const person = [
    { id: 1, firstName: "Ahmed", lastName: "Ali", color: "black" },
    { id: 2, firstName: "Mohamed", lastName: "Omar", color: "Green" },
    { id: 3, firstName: "Alan", lastName: "Hassan", color: "Yellow" },
    { id: 4, firstName: "Yasser", lastName: "Ahmed", color: "Red" },
    { id: 5, firstName: "Haval", lastName: "Mohamaed", color: "grau" },
  ];

  return (
    <CartProvider>
      <Navbar />
      <Header />
      <About />
      <Device />
      <Age />
      <Download />
      <Apped />
      <Footer />
      <Cart allData={person} />
    </CartProvider>
  );
}
export default App;
