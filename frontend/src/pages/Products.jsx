import { useEffect, useState } from "react";

import { Search, PackageOpen } from "lucide-react";

import {
  getProducts,
  getCategories,
} from "../api/productApi";

import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";

function Products() {

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("");
  const [ordering, setOrdering] = useState("");

  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const pageSize = 6;

  // Fetch categories once

  useEffect(() => {

    const fetchCategories = async () => {

      try {

        const data = await getCategories();
        setCategories(data);

      } catch (err) {

        console.error("Category error:", err);

      }

    };

    fetchCategories();

  }, []);

  // Fetch products whenever filters change

  useEffect(() => {

    let active = true;

    const fetchProducts = async () => {

      setLoading(true);
      setError("");

      try {

        const data = await getProducts({

          search,
          category,
          ordering,
          page,

        });

        if (active) {
          setProducts(data.results);
          setTotalCount(data.count);
        }

      } catch (err) {

        console.error("Product error:", err);

        if (active) {
          setError("Unable to load products.");
        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }

    };

    fetchProducts();

    return () => {
      active = false;
    };

  }, [search, category, ordering, page]);

  // Handle search

  const handleSearch = (event) => {

    event.preventDefault();

    setPage(1);
    setSearch(searchInput.trim());

  };

  // Handle category change

  const handleCategoryChange = (event) => {

    setPage(1);
    setCategory(event.target.value);

  };

  // Handle sorting

  const handleOrderingChange = (event) => {

    setPage(1);
    setOrdering(event.target.value);

  };

  // Reset filters

  const resetFilters = () => {

    setSearchInput("");
    setSearch("");
    setCategory("");
    setOrdering("");
    setPage(1);

  };

  const totalPages = Math.ceil(
    totalCount / pageSize
  );

  return (

    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* Heading */}

      <h1 className="text-3xl font-bold">
        Explore Products
      </h1>

      <p className="text-gray-500 mt-2">
        Discover products available in our store.
      </p>

      {/* Search */}

      <form
        onSubmit={handleSearch}
        className="flex gap-2 mt-8"
      >

        <input
          type="text"
          placeholder="Search products..."
          value={searchInput}
          onChange={(event) =>
            setSearchInput(event.target.value)
          }
          className="border rounded-lg px-4 py-3 flex-1 min-w-0 outline-green-600"
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-5 rounded-lg hover:bg-green-700"
        >

          <Search size={22} />

        </button>

      </form>

      {/* Filters */}

      <div className="flex flex-wrap gap-3 mt-6">

        <select
          value={category}
          onChange={handleCategoryChange}
          className="border rounded-lg px-4 py-2"
        >

          <option value="">
            All Categories
          </option>

          {categories.map((item) => (

            <option
              key={item.id}
              value={item.id}
            >

              {item.name}

            </option>

          ))}

        </select>

        <select
          value={ordering}
          onChange={handleOrderingChange}
          className="border rounded-lg px-4 py-2"
        >

          <option value="">
            Default Sorting
          </option>

          <option value="price">
            Price: Low to High
          </option>

          <option value="-price">
            Price: High to Low
          </option>

          <option value="name">
            Name: A to Z
          </option>

          <option value="-created_at">
            Newest First
          </option>

        </select>

        <button
          type="button"
          onClick={resetFilters}
          className="border px-4 py-2 rounded-lg hover:bg-gray-100"
        >

          Reset

        </button>

      </div>

      {/* Loading */}

      {loading && (

        <div className="text-center py-20">

          <div className="animate-spin h-10 w-10 border-4 border-gray-200 border-t-green-600 rounded-full mx-auto">

          </div>

          <p className="text-gray-500 mt-4">

            Loading products...

          </p>

        </div>

      )}

      {/* Error */}

      {!loading && error && (

        <div className="text-center py-16">

          <p className="text-red-600">

            {error}

          </p>

          <p className="text-gray-500 mt-2">

            Check whether the Django server is running.

          </p>

        </div>

      )}

      {/* Empty result */}

      {!loading && !error && products.length === 0 && (

        <div className="text-center py-20">

          <PackageOpen
            size={60}
            className="mx-auto text-gray-400"
          />

          <h2 className="text-xl font-semibold mt-4">

            No products found

          </h2>

          <p className="text-gray-500 mt-2">

            Try another search or category.

          </p>

        </div>

      )}

      {/* Product Grid */}

      {!loading && !error && products.length > 0 && (

        <>

          <p className="text-gray-500 mt-6">

            {totalCount} products found

          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-5">

            {products.map((product) => (

              <ProductCard
                key={product.id}
                product={product}
              />

            ))}

          </div>

          <Pagination

            currentPage={page}
            totalPages={totalPages}

            onPageChange={(newPage) => {

              setPage(newPage);

              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });

            }}

          />

        </>

      )}

    </div>

  );

}

export default Products;