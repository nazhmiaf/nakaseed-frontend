import { Link } from "react-router-dom";
import { useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <button
          onClick={() => window.location.reload()}
          className="text-green-600 text-2xl font-extrabold cursor-pointer tracking-tight"
        >
          nakaseed<span className="text-green-400">.</span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <NavLink to="/">Beranda</NavLink>
          <NavLink to="/tentang">Tentang Kami</NavLink>
          <NavLink to="/produk">Produk</NavLink>
          <a
            href="https://api.whatsapp.com/send/?phone=6288213815033"
            className="px-4 py-2 rounded-full bg-green-600 text-white hover:bg-green-700 transition"
          >
            Kemitraan
          </a>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-700"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-6 flex flex-col gap-4 bg-white">
          <MobileNavLink to="/" onClick={() => setOpen(false)}>
            Beranda
          </MobileNavLink>
          <MobileNavLink to="/tentang" onClick={() => setOpen(false)}>
            Tentang Kami
          </MobileNavLink>
          <MobileNavLink to="/produk" onClick={() => setOpen(false)}>
            Produk
          </MobileNavLink>
          <a
            href="https://api.whatsapp.com/send/?phone=6285321782858"
            className="mt-2 text-center px-4 py-3 rounded-full bg-green-600 text-white font-semibold"
          >
            Kemitraan
          </a>
        </div>
      </div>
    </header>
  );
};

const NavLink = ({ to, children }) => (
  <Link
    to={to}
    className="text-gray-700 hover:text-green-600 font-medium transition"
  >
    {children}
  </Link>
);

const MobileNavLink = ({ to, children, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="text-gray-700 text-lg font-medium hover:text-green-600 transition"
  >
    {children}
  </Link>
);

export default Header;
