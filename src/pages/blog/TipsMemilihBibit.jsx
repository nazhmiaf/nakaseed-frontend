import React from "react";
import bibitImage from "../../assets/images/bibit.jpeg";
import Footer from "../../components/Footer";
import { Chat } from "@mui/icons-material";
import ChatWindow from "../../components/ChatWindow";

function TipsMemilihBibit() {
  return (
    <>
      <main className="container mx-auto p-8 max-w-3xl">
        {/* Judul Artikel */}
        <h1 className="text-4xl font-bold text-slate-800 mb-4">
          5 Tips Memilih Bibit Berkualitas Agar Tanaman Cepat Tumbuh Subur
        </h1>
        <p className="text-lg italic text-green-600 mb-6">
          "Karena hasil panen yang hebat selalu dimulai dari bibit yang tepat."
        </p>

        {/* Gambar Header */}
        <img
          src={bibitImage}
          alt="Tips memilih bibit"
          className="w-full h-auto rounded-lg shadow-md mb-8"
        />

        {/* Konten Artikel */}
        <article className="prose prose-slate max-w-none">
          <p>
            Memilih bibit adalah langkah krusial dalam berkebun atau bertani.
            Bibit yang berkualitas merupakan investasi awal yang menentukan
            keberhasilan panen Anda. Bibit yang buruk, meskipun dirawat dengan
            baik, sering kali tidak akan memberikan hasil yang maksimal.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-2">
            1. Perhatikan Fisik Bibit
          </h2>
          <p>
            Pastikan bibit terlihat segar, tidak layu, dan bebas dari hama
            penyakit. Daun harus berwarna hijau cerah (tidak kuning atau
            berbercak), serta batang harus kokoh dan tegak. Hindari bibit yang
            tampak lemah atau memiliki daun berlubang karena itu bisa menjadi
            tanda serangan hama.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-2">
            2. Cek Perakaran
          </h2>
          <p>
            Jika memungkinkan (misalnya bibit dalam polybag), periksa akarnya
            dengan hati-hati. Akar yang sehat berwarna putih atau cokelat muda,
            menyebar merata ke seluruh media tanam, dan tidak menggumpal.
            Hindari bibit dengan akar yang busuk atau melingkar di dasar
            polybag, karena ini menandakan bibit terlalu lama tidak dipindahkan.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-2">
            3. Pilih Bibit dari Sumber Terpercaya
          </h2>
          <p>
            Selalu beli bibit dari penangkar atau toko pertanian yang sudah
            memiliki reputasi baik. Bibit dari sumber terpercaya biasanya
            memiliki label atau sertifikat mutu. Ini penting untuk memastikan
            varietas yang kamu beli benar dan tidak tercampur dengan jenis lain.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-2">
            4. Sesuaikan dengan Kondisi Tanah dan Iklim
          </h2>
          <p>
            Setiap tanaman punya preferensi tumbuh yang berbeda. Pastikan kamu
            memilih bibit yang cocok dengan kondisi tanah dan iklim di daerahmu.
            Misalnya, beberapa varietas padi atau cabai hanya optimal tumbuh di
            dataran rendah, sementara yang lain lebih cocok di dataran tinggi.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-2">
            5. Pilih Ukuran Bibit yang Tepat
          </h2>
          <p>
            Bibit yang terlalu muda biasanya belum kuat untuk dipindahkan,
            sedangkan bibit yang terlalu tua bisa stres saat ditanam. Idealnya,
            pilih bibit dengan ukuran sedang — daun sudah cukup banyak dan
            batang sudah kokoh, tapi belum terlalu besar.
          </p>

          <h2 className="text-xl font-semibold text-green-600 mt-10 mb-2">
            ✨ Kesimpulan
          </h2>
          <p>
            Dengan memilih bibit yang sehat, kuat, dan sesuai dengan kondisi
            lingkungan, kamu sudah menyiapkan pondasi terbaik untuk hasil panen
            yang subur dan melimpah. Ingat, keberhasilan berkebun bukan hanya
            soal perawatan, tapi dimulai dari bibit yang tepat.
          </p>
        </article>
      </main>
      <ChatWindow/>
      <Footer />
    </>
  );
}

export default TipsMemilihBibit;
