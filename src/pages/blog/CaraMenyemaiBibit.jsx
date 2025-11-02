import React from 'react';
import bibitImage2 from '../../assets/images/bibit2.png';
import Footer from '../../components/Footer';

function CaraMenyemaiBibit() {
  return (
    // PERBAIKAN: Tambahkan React Fragment pembuka
    <>
      <main className="container mx-auto p-8 max-w-3xl">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">
          Cara Menyemai Bibit Agar Tumbuh Seragam dan Kuat
        </h1>
        <p className="text-lg text-slate-600 mb-6">
          "Langkah kecil di awal yang menentukan kekuatan panen besar."
        </p>
        
        <img 
          src={bibitImage2} 
          alt="Cara menyemai bibit" 
          className="w-full h-auto rounded-lg shadow-md mb-8"
        />
        
        <div className="text-slate-700 leading-relaxed">
          <p>
            Konten artikel untuk "Cara Menyemai Bibit" ada di sini...
          </p>
          {/* ... Isi lengkap artikel ... */}
        </div>
      </main>
      <Footer />
    </>
    // PERBAIKAN: Tambahkan React Fragment penutup
  );
}

export default CaraMenyemaiBibit;

