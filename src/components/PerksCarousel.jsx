import React from 'react';
// Impor Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import bibitImage from '../assets/images/bibit.jpeg';
import bibitImage1 from '../assets/images/bibit1.jpg';
import bibitImage2 from '../assets/images/bibit2.png';

// Impor CSS Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Impor Ikon (Anda sudah punya @heroicons/react)
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
// Impor Link dari React Router
import { Link } from 'react-router-dom';

// Data untuk card, ganti URL gambar sesuai kebutuhan
const perksData = [
  {
    img: bibitImage,
    title: '5 Tips Memilih Bibit Berkualitas Agar Tanaman Cepat Tumbuh Subur',
    desc: 'Karena hasil panen yang hebat selalu dimulai dari bibit yang tepat.',
    href: '/blog/tips-memilih-bibit', // Link tujuan
  },
  {
    img: bibitImage1,
    title: 'Kenali Ciri Bibit yang Tidak Layak Tanam, Jangan Sampai Rugi!',
    desc: 'Sedikit lebih teliti di awal, jauh lebih untung di akhir',
    href: '/blog/ciri-bibit-tidak-layak', // Link tujuan
  },
  {
    img: bibitImage2,
    title: 'Cara Menyemai Bibit Agar Tumbuh Seragam dan Kuat',
    desc: 'Langkah kecil di awal yang menentukan kekuatan panen besar.',
    href: '/blog/cara-menyemai-bibit', // Link tujuan (menuju file di Canvas)
  },
];
// Komponen Card terpisah agar lebih rapi
// PERBAIKAN: Menerima 'href' dan mengubah <div> menjadi <Link>
// h-80 dikembalikan ke sini
function PerkCard({ img, title, desc, href }) {
  return (
    <Link
      to={href}
      className="relative h-80 block rounded-2xl overflow-hidden group"
    >
      {/* Gambar Latar */}
      <img 
        src={img} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
      />
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
      
      {/* Konten Teks */}
      <div className="absolute bottom-0 left-0 p-6">
        <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
        <p className="text-sm text-gray-200">{desc}</p>
      </div>
    </Link>
  );
}

// Komponen Carousel Utama
function PerksCarousel() {
  return (
    <>
      {/* CSS Khusus untuk Pagination Dots (agar sesuai gambar: abu-abu & hijau) */}
      <style>{`
        .swiper-pagination-custom .swiper-pagination-bullet {
          background: #D1D5DB; /* Tailwind gray-300 */
          opacity: 1;
          width: 8px;
          height: 8px;
          transition: background-color 0.3s;
        }
        .swiper-pagination-custom .swiper-pagination-bullet-active {
          background: #22c55e; /* Tailwind green-500 (sesuai logo nakaseed) */
        }
      `}</style>
      
      {/* PERUBAHAN UNTUK HASH LINK: 
        Menambahkan id="blog-section" pada tag <section> 
      */}
      <section 
        id="blog-section" 
        className="container mx-auto p-8 my-12"
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-slate-800">
          Blog
        </h2>
        
        {/* Wrapper untuk Swiper dan Tombol Navigasi Kustom */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            pagination={{ el: '.swiper-pagination-custom', clickable: true }}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            breakpoints={{
              // Tampilkan 2 slide di layar tablet/desktop
              640: {
                slidesPerView: 2,
              },
            }}
          >
            {perksData.map((perk) => (
              // PERBAIKAN: h-80 dihapus dari SwiperSlide
              <SwiperSlide key={perk.title}>
                {/* PERBAIKAN: Meneruskan 'href' ke PerkCard */}
                <PerkCard 
                  img={perk.img} 
                  title={perk.title} 
                  desc={perk.desc} 
                  href={perk.href} 
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Tombol Navigasi Kustom (kiri) */}
          <button className="swiper-button-prev-custom absolute top-1/2 -translate-y-1/2 left-0 z-10 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition disabled:opacity-0">
            <ChevronLeftIcon className="h-6 w-6 text-slate-700" />
          </button>
          
          {/* Tombol Navigasi Kustom (kanan) */}
          <button className="swiper-button-next-custom absolute top-1/2 -translate-y-1/2 right-0 z-10 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition disabled:opacity-0">
            <ChevronRightIcon className="h-6 w-6 text-slate-700" />
          </button>

          {/* Kontainer untuk Pagination Dots Kustom */}
          <div className="swiper-pagination-custom text-center pt-8"></div>
        </div>
      </section>
    </>
  );
}

export default PerksCarousel;

