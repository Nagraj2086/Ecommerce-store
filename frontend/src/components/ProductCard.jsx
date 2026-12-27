import { Link } from "react-router-dom";
import { Package } from "lucide-react";

function ProductCard({ product }) {
  return (
    <div className="border rounded-xl overflow-hidden bg-white hover:shadow-lg transition">

      <Link to={`/products/${product.id}`}>

        {product.image ? (

          <img
            src={product.image}
            alt={product.name}
            className="w-full h-52 object-contain bg-gray-50"
          />

        ) : (

          <div className="h-52 bg-gray-100 flex items-center justify-center">

            <Package
              size={60}
              className="text-gray-400"
            />

          </div>

        )}

      </Link>

      <div className="p-4">

        <p className="text-sm text-gray-500">

          {product.category_name}

        </p>

        <h3 className="font-semibold text-lg mt-1">

          {product.name}

        </h3>

        <p className="text-green-600 font-bold text-xl mt-3">

          ₹{Number(product.price).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}

        </p>

        <p className="text-sm text-gray-500 mt-2">

          Stock: {product.stock}

        </p>

        <Link
          to={`/products/${product.id}`}
          className="block text-center bg-green-600 text-white py-2 rounded-lg mt-4 hover:bg-green-700"
        >

          View Details

        </Link>

      </div>

    </div>
  );
}

export default ProductCard;