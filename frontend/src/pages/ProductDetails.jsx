import { useEffect, useState } from "react";

import { Link, useParams } from "react-router-dom";

import {
  Package,
  ArrowLeft,
  ShoppingCart,
} from "lucide-react";

import { getProductById } from "../api/productApi";

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    let active = true;

    const fetchProduct = async () => {

      setLoading(true);
      setError("");

      try {

        const data = await getProductById(id);

        if (active) {
          setProduct(data);
        }

      } catch (err) {

        console.error(err);

        if (active) {
          setError("Product not found or unavailable.");
        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }

    };

    fetchProduct();

    return () => {
      active = false;
    };

  }, [id]);

  if (loading) {

    return (

      <div className="text-center py-24">

        Loading product...

      </div>

    );

  }

  if (error || !product) {

    return (

      <div className="text-center py-24">

        <h2 className="text-2xl font-bold">

          {error || "Product not found."}

        </h2>

        <Link
          to="/products"
          className="text-green-600 mt-4 inline-block"
        >

          Back to Products

        </Link>

      </div>

    );

  }

  return (

    <div className="max-w-7xl mx-auto px-6 py-12">

      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-green-600"
      >

        <ArrowLeft size={20} />

        Back to Products

      </Link>

      <div className="grid md:grid-cols-2 gap-10 mt-8">

        {/* Product Image */}

        <div className="bg-gray-100 rounded-xl min-h-96 flex items-center justify-center">

          {product.image ? (

            <img
              src={product.image}
              alt={product.name}
              className="w-full h-96 object-contain"
            />

          ) : (

            <Package
              size={120}
              className="text-gray-400"
            />

          )}

        </div>

        {/* Product Information */}

        <div>

          <p className="text-green-600 font-medium">

            {product.category_name}

          </p>

          <h1 className="text-4xl font-bold mt-3">

            {product.name}

          </h1>

          <p className="text-3xl font-bold text-green-600 mt-5">

            ₹{Number(product.price).toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}

          </p>

          <p className="text-gray-600 mt-6 leading-relaxed whitespace-pre-line">

            {product.description}

          </p>

          <div className="mt-6">

            <p className="font-medium">

              Available Stock: {product.stock}

            </p>

            {product.stock > 0 ? (

              <p className="text-green-600 mt-2">

                In Stock

              </p>

            ) : (

              <p className="text-red-600 mt-2">

                Out of Stock

              </p>

            )}

          </div>

          <button
            type="button"
            disabled={product.stock === 0}
            className="flex items-center justify-center gap-3 bg-green-600 text-white px-8 py-3 rounded-lg mt-8 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >

            <ShoppingCart size={22} />

            Add to Cart

          </button>

          <p className="text-sm text-gray-500 mt-2">

            Cart functionality will be connected in a later stage.

          </p>

        </div>

      </div>

    </div>

  );

}

export default ProductDetails;