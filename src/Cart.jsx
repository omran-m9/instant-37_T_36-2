
import React from "react";

function Cart({ allData }) {
  return (
    <div>
      {allData.map(function (result) {
        return result.id > 2 ? (
          <div key={result.id}>
            <h2>
              My Name is: {result.firstName} {result.lastName}
            </h2>
            <h2>My Color is: {result.color}</h2>
            <h2>My Id is: {result.id}</h2>
            <hr />
          </div>
        ) : result.id === 1 ? (
          <h2 key={result.id}>Hiii</h2>
        ) : (
          <h1 key={result.id}>Not in Range</h1>
        );
      })}
    </div>
  );
}

export default Cart;
