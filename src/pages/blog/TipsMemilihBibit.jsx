import React from 'react';
// Anda bisa mengimpor gambar yang sama jika perlu
import bibitImage from '../../assets/images/bibit.jpeg'; 
import Footer from '../../components/Footer'; // PERBAIKAN: Impor Footer

function TipsMemilihBibit() {
  return (
    // PERBAIKAN: Tambahkan React Fragment pembuka
    <>
      <main className="container mx-auto p-8 max-w-3xl"> {/* Batasi lebar untuk artikel */}
        <h1 className="text-4xl font-bold text-slate-800 mb-4">
          5 Tips Memilih Bibit Berkualitas Agar Tanaman Cepat Tumbuh Subur
        </h1>
        <p className="text-lg text-slate-600 mb-6">
          "Karena hasil panen yang hebat selalu dimulai dari bibit yang tepat."
        </p>
        
        <img 
          src={bibitImage} 
          alt="Tips memilih bibit" 
          className="w-full h-auto rounded-lg shadow-md mb-8"
        />
        
        {/* Tips: Jika Anda menginstal plugin '@tailwindcss/typography', 
            Anda bisa membungkus konten artikel dengan <div className="prose lg:prose-xl"> 
            untuk styling otomatis yang cantik.
        */}
        <div className="text-slate-700 leading-relaxed">
          <p className="mb-4">
            Memilih bibit adalah langkah krusial dalam berkebun atau bertani. 
            Bibit yang berkualitas adalah investasi awal yang menentukan 
            keberhasilan panen Anda. Bibit yang buruk, meskipun dirawat dengan 
            baik, seringkali tidak akan memberikan hasil yang maksimal.
          </p>
          
          <h2 className="text-2xl font-semibold mt-6 mb-3 text-slate-800">1. Perhatikan Fisik Bibit</h2>
          <p className="mb-4">
            Pastikan bibit terlihat segar, tidak layu, dan bebas dari hama 
            penyakit. Daun harus berwarna hijau cerah (tidak kuning atau 
            berbercak) dan batang harus kokoh dan tegak.
          </p>
          
          <h2 className="text-2xl font-semibold mt-6 mb-3 text-slate-800">2. Cek Perakaran</h2>
          <p className="mb-4">
            Jika memungkinkan (misalnya dalam polybag), periksa akarnya secara 
            hati-hati. Akar yang sehat berwarna putih atau coklat muda dan 
            lebat, menyebar ke seluruh media tanam. Hindari bibit dengan akar 
            yang sudah membusuk (berwarna gelap) atau terlalu padat dan melingkar 
            di dasar (terlalu lama di polybag).
          </p>
          
          <h2 className="text-2xl font-semibold mt-6 mb-3 text-slate-800">3. ... (Lanjutkan Poin Anda) ...</h2>

          <p className="mt-6 font-semibold">
            Dengan mengikuti tips ini, Anda meningkatkan peluang keberhasilan 
            tanaman Anda untuk tumbuh subur dan menghasilkan panen yang 
            melimpah.
          </p>
        </div>
      </main>
      <Footer />
    </>
    // PERBAIKAN: Tambahkan React Fragment penutup dan Footer
  );
}

export default TipsMemilihBibit;

