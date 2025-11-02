import React from 'react';
import bibitImage1 from '../../assets/images/bibit1.jpg';
import Footer from '../../components/Footer';

function CiriBibitTidakLayak() {
  return (
    // PERBAIKAN: Tambahkan React Fragment pembuka
    <>
      <main className="container mx-auto p-8 max-w-3xl">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">
          Kenali Ciri Bibit yang Tidak Layak Tanam, Jangan Sampai Rugi!
        </h1>
        <p className="text-lg text-slate-600 mb-6">
          "Sedikit lebih teliti di awal, jauh lebih untung di akhir."
        </p>
        
        <img 
          src={bibitImage1} 
          alt="Ciri bibit tidak layak" 
          className="w-full h-auto rounded-lg shadow-md mb-8"
        />
        
        <div className="text-slate-700 leading-relaxed">
          <p>
            Konten artikel untuk "Ciri Bibit yang Tidak Layak Tanam" ada di sini...
          </p>
          {/* ... Isi lengkap artikel ... */}
        </div>
      </main>
      <Footer />
    </>
    // PERBAIKAN: Tambahkan React Fragment penutup
  );
}

export default CiriBibitTidakLayak;

