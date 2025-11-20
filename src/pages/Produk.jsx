import React from "react";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import ChatWindow from '../components/ChatWindow';

// Import gambar produk
import hibrida from '../assets/images/tomat.jpg'; 
import geulis from '../assets/images/terong.jpg';
import harum from '../assets/images/Seledri.jpg';
import galing from '../assets/images/SeladaKriting.jpg';
import fatma from '../assets/images/Caisim.jpg';
import rumbay from '../assets/images/cabeRawit1.jpg';
import liong from '../assets/images/cabeRawit.jpg';

// Data produk + link eksternal
const products = [
  {
    id: 1,
    title: "Tomat Hibrida F1",
    image: hibrida,
    category: "Sayuran Buah",
    tag: "Unggulan",
    href: "https://shopee.co.id/tomat-hibrida-f1",
  },
  {
    id: 2,
    title: "Terong Geulis F1",
    image: geulis,
    category: "Sayuran Buah",
    tag: "Favorit Petani",
    href: "https://tokopedia.com/terong-geulis-f1",
  },
  {
    id: 3,
    title: "Seledri Harum",
    image: harum,
    category: "Sayuran Daun",
    tag: "Populer",
    href: "https://lazada.co.id/seledri-harum",
  },
  {
    id: 4,
    title: "Selada Kriting Galing",
    image: galing,
    category: "Sayuran Daun",
    tag: "Premium",
    href: "https://shopee.co.id/selada-kriting-galing",
  },
  {
    id: 5,
    title: "Caisim Fatma",
    image: fatma,
    category: "Sayuran Daun",
    tag: "Tahan Hama",
    href: "https://tokopedia.com/caisim-fatma",
  },
  {
    id: 6,
    title: "Cabe Rawit Rumbay",
    image: rumbay,
    category: "Sayuran Buah",
    tag: "Produksi Tinggi",
    href: "https://shopee.co.id/cabe-rawit-rumbay",
  },
  {
    id: 7,
    title: "Cabe Rawit Liong",
    image: liong,
    category: "Sayuran Buah",
    tag: "Varietas Baru",
    href: "https://tokopedia.com/cabe-rawit-liong",
  },
];

export default function Produk() {
  return (
    <>
      <section className="min-h-screen bg-neutral-50 py-20 px-6 sm:px-12">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-extrabold text-center mb-14 tracking-tight text-neutral-900"
        >
          Produk Kami
        </motion.h1>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto"
        >
          {products.map((item) => (
            <motion.a
              href={item.href}
              key={item.id}
              target="_blank"
              rel="noopener noreferrer"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5 }}
              className="group relative rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer block"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out"></div>

              {/* Text Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-6 group-hover:translate-y-0 transition-all duration-500 ease-out">
                <h2 className="text-lg font-semibold text-white mb-1 drop-shadow-md">
                  {item.title}
                </h2>
                <p className="text-sm text-gray-300">{item.category}</p>
              </div>

              {/* Tag */}
              {item.tag && (
                <span className="absolute top-4 left-4 bg-black/80 text-white text-xs px-3 py-1 rounded-full uppercase tracking-wide">
                  {item.tag}
                </span>
              )}
            </motion.a>
          ))}
        </motion.div>
      </section>
          <ChatWindow/>
      <Footer />
    </>
  );
}
