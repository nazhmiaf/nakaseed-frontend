import React, { useState } from 'react';
// Impor ikon
import { Bars3Icon, XMarkIcon, ChevronDownIcon } from '@heroicons/react/24/solid';
// GANTI: Menggunakan HashLink agar bisa scroll ke ID
import { HashLink as Link } from 'react-router-hash-link';

// Data untuk link navigasi
const navLinks = [
//  { name: 'Beranda', href: '/' },
  { name: 'Tentang Kami', href: '/tentang' },
  { name: 'Produk', href: '/produk' },
  // DIUBAH: Tautan ini sekarang akan scroll ke #blog-section di homepage
  { name: 'Blog', href: '/#blog-section' }, 
  {
    name: 'Hubungi Kami',
    href: '/kontak',
    hasDropdown: true,
    dropdownItems: [
      { name: 'Pembelian Retail', href: '/retail' },
      { name: 'Jadi Distributor', href: '/distributor' },
    ],
  },
];

function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderNavLinks = (isMobile = false) =>
    navLinks.map((link) => {
      // --- KASUS 1: LINK PUNYA DROPDOWN ---
      if (link.hasDropdown && link.dropdownItems) {
        
        if (isMobile) {
          return (
            <React.Fragment key={link.name}>
              {/* 2. Ganti <a> dengan <Link> */}
              <Link
                to={link.href}
                className="flex items-center justify-between text-slate-800 hover:text-black py-3 text-lg"
              >
                {link.name}
                <ChevronDownIcon className="h-4 w-4 ml-1" />
              </Link>
              <div className="pl-4 flex flex-col space-y-2">
                {link.dropdownItems.map((item) => (
                  // 2. Ganti <a> dengan <Link>
                  <Link
                    key={item.name}
                    to={item.href}
                    className="flex items-center text-slate-600 hover:text-slate-800 py-2 text-base"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </React.Fragment>
          );
        }

        // Versi DESKTOP
        return (
          <div key={link.name} className="relative group">
            {/* 2. Ganti <a> dengan <Link> */}
            <Link
              to={link.href}
              className="flex items-center text-slate-800 hover:text-black px-3 py-2"
            >
              {link.name}
              <ChevronDownIcon className="h-4 w-4 ml-1" />
            </Link>
            <div
              className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-48 bg-white rounded-md shadow-lg 
                         py-1 z-20 hidden group-hover:block transition-all duration-150"
            >
              {link.dropdownItems.map((item) => (
                // 2. Ganti <a> dengan <Link>
                <Link
                  key={item.name}
                  to={item.href}
                  className="block px-4 py-2 text-sm text-slate-800 hover:bg-gray-100"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        );
      }

      // --- KASUS 2: LINK BIASA (Tanpa Dropdown) ---
      return (
        // 2. Ganti <a> dengan <Link>
        <Link
          key={link.name}
          to={link.href}
          className={`flex items-center text-slate-800 hover:text-black
            ${isMobile ? 'py-3 text-lg' : 'px-3 py-2'}`}
        >
          {link.name}
        </Link>
      );
    });

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            <div className="flex-shrink-0">
              {/* 3. Ganti logo <a> dengan <Link> */}
              <Link to="/" className="text-2xl font-bold text-green-600">
                nakaseed.
              </Link>
            </div>

            <nav className="hidden md:flex flex-grow justify-end">
              <div className="flex items-center space-x-2">
                {renderNavLinks(false)}
              </div>
            </nav>

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsSidebarOpen(true)}
                aria-label="Open menu"
                className="text-slate-900 focus:outline-none"
              >
                <Bars3Icon className="h-7 w-7" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* ===== SIDEBAR MOBILE ===== */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black opacity-50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white text-slate-800 transform
          ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}
          transition-transform duration-300 ease-in-out z-50 md:hidden`}
      >
        <div className="flex justify-end p-4 h-20 items-center">
          <button
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Close menu"
            className="text-slate-900 focus:outline-none"
          >
            <XMarkIcon className="h-7 w-7" />
          </button>
        </div>

        <nav className="flex flex-col px-4 space-y-1">
          {renderNavLinks(true)}
        </nav>

      </div>
    </>
  );
}

export default Header;


