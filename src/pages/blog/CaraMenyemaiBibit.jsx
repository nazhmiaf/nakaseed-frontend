import React from 'react';
import bibitImage2 from '../../assets/images/bibit2.png';
import Footer from '../../components/Footer';
import ChatWindow from '../../components/ChatWindow';

function CaraMenyemaiBibit() {
  return (
    <>
      <main className="container mx-auto px-6 py-12 max-w-3xl">
        {/* Judul & Kutipan */}
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Cara Menyemai Bibit Agar Tumbuh Seragam dan Kuat
          </h1>
          <p className="text-lg text-green-600 italic">
            “Langkah kecil di awal yang menentukan kekuatan panen besar.”
          </p>
        </header>

        {/* Gambar Utama */}
        <div className="flex justify-center mb-10">
          <img
            src={bibitImage2}
            alt="Cara menyemai bibit"
            className="w-full max-h-[450px] object-cover rounded-2xl shadow-md"
          />
        </div>

        {/* Konten Artikel */}
        <article className="text-gray-800 leading-relaxed space-y-6">
          <p>
            Menyemai bibit bukan sekadar menabur benih di tanah. Ini adalah proses penting
            untuk memastikan bibit tumbuh seragam, sehat, dan siap dipindahkan ke lahan tanam
            dengan tingkat keberhasilan tinggi. Kalau langkah ini dilakukan asal-asalan,
            bibit bisa tumbuh tidak merata, mudah layu, atau bahkan gagal tumbuh sama sekali.
          </p>

          {/* Poin 1 */}
          <section>
            <h2 className="text-2xl font-semibold text-green-700 mb-2">
              1. Pilih Media Semai yang Tepat
            </h2>
            <p>
              Gunakan media semai yang gembur, steril, dan mampu menahan air dengan baik —
              misalnya campuran tanah halus, kompos matang, dan sekam bakar dengan perbandingan
              <span className="font-semibold"> 2:1:1</span>. Pastikan media bebas dari jamur
              dan serangga agar benih tidak busuk.
            </p>
          </section>

          {/* Poin 2 */}
          <section>
            <h2 className="text-2xl font-semibold text-green-700 mb-2">
              2. Rendam Benih Sebelum Disemai
            </h2>
            <p>
              Rendam benih dalam air hangat selama 6–12 jam untuk merangsang perkecambahan.
              Pilih benih yang tenggelam karena biasanya memiliki daya tumbuh lebih baik.
            </p>
          </section>

          {/* Poin 3 */}
          <section>
            <h2 className="text-2xl font-semibold text-green-700 mb-2">
              3. Tabur dan Tutup Tipis
            </h2>
            <p>
              Sebar benih secara merata di permukaan media, lalu tutup tipis dengan tanah halus
              atau sekam. Jangan menekan terlalu dalam agar bibit bisa menembus permukaan dengan
              mudah saat tumbuh.
            </p>
          </section>

          {/* Poin 4 */}
          <section>
            <h2 className="text-2xl font-semibold text-green-700 mb-2">
              4. Jaga Kelembapan dan Sirkulasi Udara
            </h2>
            <p>
              Semprot lembut air setiap hari agar media tetap lembap, bukan becek. Jika
              menggunakan tray semai, letakkan di tempat teduh namun tetap mendapatkan cahaya
              cukup. Hindari area yang terlalu panas atau terlalu lembap agar bibit tidak
              cepat layu.
            </p>
          </section>

          {/* Poin 5 */}
          <section>
            <h2 className="text-2xl font-semibold text-green-700 mb-2">
              5. Pindahkan Saat Bibit Kuat
            </h2>
            <p>
              Bibit siap dipindahkan ketika sudah memiliki 3–4 helai daun sejati dan akar cukup
              kuat. Lakukan pemindahan pada sore hari agar bibit tidak stres oleh panas
              matahari.
            </p>
          </section>

          {/* Penutup / Quote */}
          <blockquote className="border-l-4 border-green-600 pl-4 italic text-gray-700 mt-8">
            Dengan menyemai bibit dengan benar, kamu memberi tanaman start terbaik untuk tumbuh
            kuat, sehat, dan seragam. Ingat, hasil besar dimulai dari langkah kecil yang teliti.
          </blockquote>
        </article>
      </main>
      <ChatWindow/>
      <Footer />
    </>
  );
}

export default CaraMenyemaiBibit;
