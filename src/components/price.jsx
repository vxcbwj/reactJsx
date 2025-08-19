import React from "react";

export default function Price({ price }) {
  return <h5>${price.toFixed(2)}</h5>;
}
