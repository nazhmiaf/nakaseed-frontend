import React from 'react';
// 1. Impor gambar dari folder assets
import HomeBg from '../assets/homepg.jpeg'; 
import PerksCarousel from '../components/PerksCarousel';
import Footer from '../components/Footer';
import ChatWindow from '../components/ChatWindow';

function HomePage() {
  return (
    <main>
      {/* 2. Modifikasi <section> */}
      <section 
        className="h-[60vh] flex items-center justify-center bg-cover bg-center bg-no-repeat relative" // 3. Hapus bg-gray-200, tambahkan class background & relative
        style={{ backgroundImage: `url(${HomeBg})` }} // 4. Terapkan gambar via inline style
      >
        {/* 5. Tambahkan overlay gelap untuk keterbacaan teks */}
        <div className="absolute inset-0 bg-black opacity-50 z-0"></div> 

        {/* 6. Jadikan konten relative (z-10) agar berada di atas overlay (z-0) */}
        <div className="text-center relative z-10">
          <h1 className="text-5xl font-bold text-white"> {/* 7. Ubah warna teks menjadi putih */}
            nakaseed
          </h1>
          <p className="text-xl text-gray-100 mt-4"> {/* 7. Ubah warna teks menjadi putih pudar */}
            Solusi utama untuk kebutuhan pakan berkualitas.
          </p>
          {/* <a
            href="/produk"
            className="mt-8 inline-block bg-red-600 text-white px-6 py-3 rounded-lg font-semibold text-lg hover:bg-red-700 transition"
          >
            Lihat Produk Kami
          </a> */}
        </div>
      </section>

      {/* Contoh Bagian Fitur */}
      <section className="container mx-auto p-8 my-12">
        <h2 className="text-3xl font-bold text-center mb-8">Mengapa Memilih Kami?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Item 1 */}
          <div className="bg-white border-gray-500 border p-6 rounded-lg shadow-xl text-center">
            <h3 className="text-xl font-semibold mb-2">Kualitas Terbaik</h3>
            <p>Kami hanya menyediakan produk dengan standar kualitas tertinggi.</p>
          </div>
          {/* Item 2 */}
          <div className="bg-white border-gray-500 border p-6 rounded-lg shadow-xl text-center">
            <h3 className="text-xl font-semibold mb-2">Harga Kompetitif</h3>
            <p>Dapatkan penawaran harga terbaik untuk proyek skala besar maupun kecil.</p>
          </div>
          {/* Item 3 */}
          <div className="bg-white border-gray-500 border p-6 rounded-lg shadow-xl text-center">
            <h3 className="text-xl font-semibold mb-2">Layanan Distributor</h3>
            <p>Bergabunglah dengan jaringan distributor kami di seluruh Indonesia.</p>
          </div>
        </div>
      </section>

      <ChatWindow/>
      
      <PerksCarousel />
      <Footer />
    </main>
  );
}

export default HomePage;
