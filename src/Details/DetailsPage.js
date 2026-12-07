
import React, { useContext } from "react";
import Navbar from "../Home/Navbar";
import { useParams, NavLink } from "react-router-dom";
import { ApiValue } from "../Data/ApiData";

function DetailsPage() {
  const { sayed } = useParams();

  const data = useContext(ApiValue);

  const index = Number(sayed) - 1;

  const product = data[index];

  return (
    <div>
      <Navbar />

      <br />
      <br />
      <br />

      <div className="container">

        {!product ? (
          <h3 className="text-center">Loading...</h3>
        ) : (
          <div className="row">

            <div className="col-md-6">
              <img
                src={product.images[0]}
                className="w-100"
                alt={product.title}
              />
            </div>

            <div className="col-md-6 mt-5 pt-5 text-center">

              <h4 className="mt-3">
                Name: {product.title}
              </h4>

              <h6 className="mt-3">
                Brand: {product.brand}
              </h6>

              <h6 className="mt-3">
                Category: {product.category}
              </h6>

              <h6 className="mt-3">
                Stock: {product.stock}
              </h6>

              <h6 className="mt-3">
                Discount: {product.discountPercentage}%
              </h6>

              <h6 className="mt-3">
                Rating: {product.rating} of 5
              </h6>

              <h6 className="mt-3">
                Price: {product.price}$
              </h6>

              <h6 className="mt-3">
                ID: {product.id}
              </h6>

              <NavLink
                to="/products"
                className="btn btn-dark form-control"
              >
                Continue Shopping
              </NavLink>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default DetailsPage;


