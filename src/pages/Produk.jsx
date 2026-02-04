import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import Footer from "../components/Footer";
import ChatWindow from "../components/ChatWindow";
import { Link } from "react-router-dom";
import { formatRupiah } from "../utils/formatRupiah";

const apiUrl = import.meta.env.VITE_API_URL;

export default function Produk() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${apiUrl}api/v1/products/`)
      .then((res) => {
        setProducts(res.data ?? []);
      })
      .catch((err) => console.error("API ERROR:", err))
      .finally(() => setLoading(false));
  }, []);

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

        {/* LOADING STATE */}
        {loading && (
          <p className="text-center text-lg text-gray-500">Loading...</p>
        )}

        {/* NO DATA */}
        {!loading && products.length === 0 && (
          <p className="text-center text-lg text-gray-500">
            Tidak ada produk tersedia
          </p>
        )}

        {/* PRODUCT GRID */}
        {!loading && products.length > 0 && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto"
          >
            {products.map((item) => (
              <Link to={`/produkDetail/${item.id}`} key={item.id}>
                <motion.div
                  key={item.id}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.5 }}
                  className="group relative rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer block"
                >
                  {/* IMAGE */}
                  <div>
                    <img
                      src={
                        item.image ??
                        "https://placehold.co/300x300?text=No+Image"
                      }
                      alt={item.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out"></div>

                  {/* TEXT */}
                  <div className="mb-3 absolute bottom-0 left-0 right-0 p-5 translate-y-6 group-hover:translate-y-0 transition-all duration-500 ease-out">
                    <h2 className="text-lg font-semibold text-white mb-1 drop-shadow-md">
                      {item.title}
                    </h2>
                    <p className="text-sm text-gray-300">
                      Harga: {formatRupiah(item.price)}
                    </p>
                  </div>

                  {/* TAG OPTIONAL */}
                  {item.tag && (
                    <span className="absolute top-4 left-4 bg-black/80 text-white text-xs px-3 py-1 rounded-full uppercase tracking-wide">
                      {item.tag}
                    </span>
                  )}
                </motion.div>
              </Link>
            ))}
          </motion.div>
        )}
      </section>

      <ChatWindow />
      <Footer />
    </>
  );
}
