import React, { useContext, useState } from "react";
import Navbar from "../Home/Navbar";
import { NavLink } from "react-router-dom";
import { ApiValue } from "../Data/ApiData";
import { CartProvider,useCart } from "react-use-cart";


function Page() {
  const data = useContext(ApiValue);

  const [search, setSearch] = useState("");

  const getValue = (event) => {
    setSearch(event.target.value);
  };

const{addItem} = useCart();

  return (
    <div>
      <div className="container">
        <div className="row">
          <div className="col-md-10 m-auto">
            <input
              onChange={getValue}
              type="text"
              className="form-control"
              placeholder="Search..."
            />
          </div>

          {data
            .filter(
              (item) =>
                search === "" ||
                item.id.toString() === search ||
                item.title.toLowerCase().includes(search.toLowerCase()),
            )
            .map((item) => (
              <div className="col-md-4 text-center mb-5" key={item.id}>
                <img src={item.images[0]} className="w-100" alt={item.title} />

                <h6>Name: {item.title}</h6>
                <h6>Price: {item.price}</h6>
                <h6>ID: {item.id}</h6>

                <NavLink
                  to={`/details/${item.id}`}
                  className="btn btn-dark form-control"
                >
                  <i className="fa-solid fa-eye"></i> Details
                </NavLink>
                <button onClick={()=>addItem(item)} className="btn btn-dark form-control my-2"><i class="fa-solid fa-cart-shopping mr-1"></i>Add to Cart</button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

function ProductPage() {
  return (
    <CartProvider>
      <Navbar />

      <br />
      <br />
      <br />
      <br />
      <br />
      <Page />
    </CartProvider>
  );
}

export default ProductPage;
