import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Footer from "../components/Footer";
import ChatWindow from "../components/ChatWindow";
import {formatRupiah} from "../utils/formatRupiah";

const ProdukDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}api/v1/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error("API ERROR:", err));
  }, [id]);

  return (
    <div className="bg-white min-h-screen flex flex-col">
      <div className="max-w-6xl mx-auto w-full px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* IMAGE */}
        <div className="flex justify-center">
          <img
            src={product?.image}
            className="w-full max-w-sm h-96 object-cover rounded-xl shadow-md"
            alt={product?.title}
          />
        </div>

        {/* PRODUCT INFO */}
        <div className="flex flex-col justify-between py-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-wide mb-3">
              {product?.title}
            </h1>

            <p className="text-2xl md:text-3xl font-semibold text-green-700 mb-5">
              {formatRupiah(product?.price)}
            </p>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-gray-700 font-semibold capitalize">
                {product?.category}
              </span>
              <span className="px-3 py-1 bg-orange-300 text-orange-800 rounded-full font-semibold capitalize text-sm">
                {product?.tag}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-4 mt-8">
            <a
              href='https://api.whatsapp.com/send/?phone=6288213815033'
              className="w-full text-center bg-green-600 text-white duration-300 py-3 rounded-full text-lg font-semibold hover:bg-green-700 transition-all"
            >
              Info Kemitraan
            </a>

            <a
              href={product?.href}
              className="w-full text-center border-2 border-green-600 text-green-600 py-3 cursor-pointer rounded-full text-lg font-semibold hover:bg-green-600 duration-300 hover:text-white transition-all"
            >
              Kunjungi Toko
            </a>
          </div>
        </div>
      </div>

      <ChatWindow />
      <Footer />
    </div>
  );
};

export default ProdukDetail;
