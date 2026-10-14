import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext);

  return (
    <div>
      <Link className="text-grey-700 Cursor-pointer" to={`/product/${id}`}>
        <img
          className="hover:scale-110 transaction else-in-out"
          src={image[0]}
          alt=""
        />
      </Link>
      <p className="pt-3 pb-1 text-sm">{name}</p>
      <p className="text-sm font-medium">
        {currency}
        {price}
      </p>
    </div>
  );
};

export default ProductItem;
