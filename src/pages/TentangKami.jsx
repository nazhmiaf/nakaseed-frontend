import React from 'react';
import Footer from '../components/Footer';
import ChatWindow from '../components/ChatWindow';

function TentangKami() {
  return (
    <>
      <main className="container ">
        
        {/* ===== SIAPA KAMI ===== */}
        <div className='bg-green-600'>

        <section className="space-y-6 mx-auto px-4 py-16 max-w-4xl space-y-20 text-center">
          <h2 className="text-3xl font-bold text-white">Siapa Kami?</h2>
          <div className="text-lg text-slate-700 leading-relaxed space-y-4 text-left md:text-center">
            <p className='text-white text-center'>
              Nakaseed adalah sebuah merek benih sayuran yang diproduksi dan dikemas oleh
              <strong> PT Mahatani Pertiwi Sejahtera</strong>. Produk kami telah dipasarkan ke seluruh Indonesia
              untuk memenuhi kebutuhan benih nasional yang bermutu dan berkualitas dengan harga yang terjangkau.
              Pabrik pengolahan kami berbasis di Kota Bogor, namun mitra produksi kami tersebar di beberapa wilayah
              pulau Jawa.
            </p>
            <p className='text-white text-center'>
              Untuk menghadirkan kualitas prima, kami melakukan <em>Quality Control</em> dan pengemasan berstandar
              tinggi. Melalui tahapan yang panjang, kami menghadirkan benih hortikultura terbaik bagi para petani.
              Sampai saat ini, Garuda Seed memiliki lebih dari 40 varietas benih yang siap dipasarkan ke seluruh
              wilayah Indonesia.
            </p>
          </div>
        </section>
        </div>

        {/* ===== TENTANG PERUSAHAAN ===== */}
        <section className="space-y-6 text-center mx-auto px-4 py-16 max-w-4xl space-y-20">
          <h2 className="text-3xl font-bold text-slate-900">Tentang Perusahaan</h2>
          <div className="text-lg text-slate-700 leading-relaxed space-y-4 text-left md:text-center">
            <p className='text-center'>
              PT Adro Tetap Berjaya Sejahtera adalah perusahaan benih sayuran di Indonesia yang memiliki komitmen
              untuk terus mengabdi kepada para petani di Indonesia. Perusahaan kami telah berdiri lebih dari satu
              dekade untuk memproduksi benih yang berkualitas dengan kemurnian dan daya kecambah yang tinggi.
              Kami bertekad untuk terus menyediakan produk benih yang berkualitas dengan menerapkan bisnis secara
              bertanggung jawab. Hal ini dilakukan agar kami dapat terus berkembang untuk memenuhi permintaan
              para petani di Indonesia.
            </p>
            <p className='text-center'>
              PT Mahatani Pertiwi Sejahtera telah lulus uji untuk pemenuhan standar mutu sertifikasi
              <strong> ISO 9001:2015</strong>. Penerapan sistem manajemen mutu ini bertujuan untuk menghasilkan
              produk benih yang memenuhi persyaratan pelanggan serta peraturan yang berlaku. Sertifikasi tersebut
              membuktikan bahwa kualitas produk benih kami telah diakui dan mengadopsi sistem manajemen mutu yang
              sesuai dengan standar internasional.
            </p>
          </div>
        </section>

      </main>
      <ChatWindow/>
      <Footer />
    </>
  );
}

export default TentangKami;
