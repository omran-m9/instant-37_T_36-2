import React from "react";
import Navbar from "../Home/Navbar";
import { useCart, CartProvider } from "react-use-cart";
import { NavLink } from "react-router";

function Cart() {
  const {isEmpty, items, updateItemQuantity, removeItem,emptyCart ,totalItems,totalUniqueItems ,cartTotal} = useCart();

 if(isEmpty){
    return(
        <div className="text-center">
            <img src="/img/11329060.png"></img>
            <h4>Your Cart is empty...</h4>
        </div>
    )
 }

  return (
    <div>
      <div className="container">
        <div className="row">
          <div className="col-md-10 m-auto">
            <h4 className="text-center">Details of Your Products ({totalUniqueItems})
                <button className="bt btn-danger" onClick={()=>emptyCart()}>empty All</button>
            </h4>

            <table className="table table-dark text-center">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Operation</th>
                </tr>
              </thead>

              <tbody>
                {items.map((result) => {
                  return (
                    <tr key={result.id}>
                      <td>
                        <img
                          src={result.images[0]}
                          style={{ height: "100px" }}
                          alt={result.title}
                        />
                      </td>

                      <td>{result.id}</td>

                      <td>{result.title}</td>

                      <td>{result.quantity}</td>

                      <td>{Math.ceil(result.price * result.quantity)}$</td>

                      <td>
                        <button className="btn btn-warning"
                          onClick={() =>
                            updateItemQuantity(result.id, result.quantity - 1)
                          }>-</button>

                        <button className="btn btn-success mx-2"
                          onClick={() =>
                            updateItemQuantity(result.id, result.quantity + 1)
                          }>+</button>

                        <button className="btn btn-danger" onClick={() => removeItem(result.id)}>&times;</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr>
                <td>Total</td>
                <td>----</td>
                <td>----</td>
                <td>{totalItems}</td>
                <td>{Math.ceil(cartTotal)}$</td>
                <td>
                    <NavLink to="/products" className="btn btn-primary">Continue Shopping</NavLink>
                </td>
                </tr>
              </tfoot>
            </table>

            {items.length === 0 && (
              <h5 className="text-center">Your cart is empty!</h5>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CartPage() {
  return (
    <CartProvider>
      <Navbar />

      <br />
      <br />
      <br />
      <br />
      <br />

      <Cart />
    </CartProvider>
  );
}

export default CartPage;
