import React, { useState } from 'react';
import { Bars3Icon, XMarkIcon, ChevronDownIcon } from '@heroicons/react/24/solid';
import { HashLink as Link } from 'react-router-hash-link';

const navLinks = [
  { name: 'Tentang Kami', href: '/tentang' },
  { name: 'Produk', href: '/produk' },
  { name: 'Blog', href: '/#blog-section' },
  {
    name: 'Kemitraan', href: 'https://wa.me/6282119931207',
    dropdownItems: [
      { name: 'Pembelian Retail', href: '/retail' },
      // { name: 'Jadi Distributor', href: '/distributor' },
    ],
  },
];

// Link biasa tanpa dropdown
const NavItem = ({ link, isMobile }) => (
  <Link
    to={link.href}
    className={`flex items-center hover:text-green-600 text-slate-800 transition-all duration-300
      ${isMobile ? 'py-3 text-lg' : 'px-3 py-2'}`}
  >
    {link.name}
  </Link>
);

// Dropdown nav item
const DropdownNavItem = ({ link, isMobile }) => {
  const isHoverOnly = !link.href;

  const Trigger = isHoverOnly ? (
    <span
      className={`flex items-center cursor-default text-slate-800 transition 
        ${isMobile ? 'py-3 text-lg' : 'px-3 py-2'} hover:text-black`}
    >
      {link.name}
      <ChevronDownIcon className="h-4 w-4 ml-1" />
    </span>
  ) : (
    <Link
      to={link.href}
      className={`flex items-center text-slate-800 hover:text-black transition 
        ${isMobile ? 'py-3 text-lg' : 'px-3 py-2'}`}
    >
      {link.name}
      <ChevronDownIcon className="h-4 w-4 ml-1" />
    </Link>
  );

  return (
    <div className={`${isMobile ? '' : 'relative group'}`}>
      {Trigger}

      {/* Dropdown Menu */}
      <div
        className={`flex flex-col ${
          isMobile
            ? 'pl-4 space-y-2'
            : `absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-white rounded-xl shadow-lg py-2 z-20
               opacity-0 -translate-y-5 scale-95 pointer-events-none
               group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-hover:pointer-events-auto
               transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]`
        }`}
      >
        {link.dropdownItems.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            className={`${
              isMobile
                ? 'text-slate-600 hover:text-slate-800 py-2 text-base'
                : 'block px-4 py-2 text-sm text-slate-800 hover:bg-gray-100 transition-colors'
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderNavLinks = (isMobile = false) =>
    navLinks.map((link) =>
      link.dropdownItems ? (
        <DropdownNavItem key={link.name} link={link} isMobile={isMobile} />
      ) : (
        <NavItem key={link.name} link={link} isMobile={isMobile} />
      )
    );

  return (
    <>
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="text-2xl font-bold text-green-600">
              nakaseed.
            </Link>

            <nav className="hidden md:flex flex-grow justify-end">
              <div className="flex items-center space-x-2">{renderNavLinks(false)}</div>
            </nav>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open menu"
              className="md:hidden text-slate-900"
            >
              <Bars3Icon className="h-7 w-7" />
            </button>
          </div>
        </div>
      </header>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 w-72 h-full bg-white text-slate-800 z-50 transition-transform 
        duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}
      >
        <div className="flex justify-end p-4">
          <button
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Close menu"
          >
            <XMarkIcon className="h-7 w-7 text-slate-900" />
          </button>
        </div>

        <nav className="flex flex-col px-4 space-y-1">{renderNavLinks(true)}</nav>
      </aside>
    </>
  );
}
