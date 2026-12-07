import axios from "axios";
import React, { createContext, useEffect, useState } from "react";

const ApiValue = createContext();

function ApiData({ children }) {
  const [text, setText] = useState([]);

  useEffect(() => {
    axios.get("https://dummyjson.com/products")
      .then((result) => {
        setText(result.data.products);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <ApiValue.Provider value={text}>
      {children}
    </ApiValue.Provider>
  );
}

export { ApiData, ApiValue };
