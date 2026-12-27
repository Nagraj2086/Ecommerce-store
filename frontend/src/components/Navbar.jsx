import { useState } from "react";

import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  ShoppingBag,
  ShoppingCart,
  Menu,
  X,
  User,
  LogOut,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Navbar() {

  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();

  const {
    user,
    logout,
    loading,
    isAuthenticated,
  } = useAuth();

  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-green-600 font-semibold"
      : "text-gray-600 hover:text-green-600";

  const handleLogout = () => {

    logout();

    setIsOpen(false);

    navigate("/", {
      replace: true,
    });

  };

  return (

    <nav className="bg-white border-b sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold"
        >

          <ShoppingBag className="text-green-600" />

          ShopEase

        </Link>

        {/* Desktop Navigation */}

        <div className="hidden md:flex items-center gap-6">

          <NavLink
            to="/"
            className={linkStyle}
          >

            Home

          </NavLink>

          <NavLink
            to="/products"
            className={linkStyle}
          >

            Products

          </NavLink>

          {!loading && isAuthenticated ? (

            <>

              <span className="flex items-center gap-2 text-gray-700">

                <User size={18} />

                Hi, {user.username}

              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 text-red-600 hover:text-red-700"
              >

                <LogOut size={18} />

                Logout

              </button>

            </>

          ) : !loading ? (

            <>

              <NavLink
                to="/login"
                className={linkStyle}
              >

                Login

              </NavLink>

              <Link
                to="/register"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >

                Register

              </Link>

            </>

          ) : (

            <span className="text-gray-500 text-sm">

              Checking session...

            </span>

          )}

        </div>

        {/* Right Icons */}

        <div className="flex items-center gap-4">

          <button
            type="button"
            aria-label="Shopping cart"
            className="text-gray-600 hover:text-green-600"
          >

            <ShoppingCart />

          </button>

          <button
            type="button"
            aria-label="Toggle menu"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >

            {isOpen ? <X /> : <Menu />}

          </button>

        </div>

      </div>

      {/* Mobile Navigation */}

      {isOpen && (

        <div className="md:hidden flex flex-col gap-4 px-6 pb-5">

          <NavLink
            to="/"
            className={linkStyle}
            onClick={() => setIsOpen(false)}
          >

            Home

          </NavLink>

          <NavLink
            to="/products"
            className={linkStyle}
            onClick={() => setIsOpen(false)}
          >

            Products

          </NavLink>

          {!loading && isAuthenticated ? (

            <>

              <span className="flex items-center gap-2 text-gray-700">

                <User size={18} />

                Hi, {user.username}

              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 text-red-600 text-left"
              >

                <LogOut size={18} />

                Logout

              </button>

            </>

          ) : !loading ? (

            <>

              <NavLink
                to="/login"
                className={linkStyle}
                onClick={() => setIsOpen(false)}
              >

                Login

              </NavLink>

              <NavLink
                to="/register"
                className={linkStyle}
                onClick={() => setIsOpen(false)}
              >

                Register

              </NavLink>

            </>

          ) : (

            <span className="text-gray-500">

              Checking session...

            </span>

          )}

        </div>

      )}

    </nav>

  );

}

export default Navbar;