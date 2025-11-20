import React from "react";
import bibitImage1 from "../../assets/images/bibit1.jpg";
import Footer from "../../components/Footer";
import { Chat } from "@mui/icons-material";
import ChatWindow from "../../components/ChatWindow";

function CiriBibitTidakLayak() {
  return (
    <>
      <main className="container mx-auto p-8 max-w-3xl">
        {/* Judul Artikel */}
        <h1 className="text-4xl font-bold text-slate-800 mb-4">
          Kenali Ciri Bibit yang Tidak Layak Tanam, Jangan Sampai Rugi!
        </h1>
        <p className="text-lg italic text-green-600 mb-6">
          "Sedikit lebih teliti di awal, jauh lebih untung di akhir."
        </p>

        {/* Gambar Header */}
        <img
          src={bibitImage1}
          alt="Ciri bibit tidak layak"
          className="w-full h-auto rounded-lg shadow-md mb-8"
        />

        {/* Konten Artikel */}
        <article className="prose prose-slate max-w-none">
          <p>
            Dalam dunia pertanian, memilih bibit yang tepat bukan cuma soal
            harga atau ketersediaan. Kualitas bibit punya peran besar dalam
            menentukan hasil akhir panen. Banyak petani pemula yang rugi waktu
            dan biaya hanya karena menanam bibit yang sebenarnya sudah tidak
            layak tanam.
          </p>

          <p>
            Nah, biar kamu nggak ikut-ikutan rugi, yuk kenali beberapa tanda
            bibit yang **tidak layak tanam** berikut ini.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-2">
            1. Daun Layu, Kering, atau Berlubang
          </h2>
          <p>
            Bibit dengan daun layu atau kering biasanya sudah kehilangan daya
            tahan terhadap stres lingkungan. Daun yang berlubang atau berbercak
            juga bisa menandakan adanya serangan hama atau penyakit. Kondisi ini
            membuat bibit sulit tumbuh optimal meskipun sudah diberi perawatan
            ekstra.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-2">
            2. Batang Lemah atau Bengkok
          </h2>
          <p>
            Batang yang lembek, bengkok, atau mudah patah adalah pertanda bahwa
            bibit tidak berkembang secara sehat. Bibit seperti ini biasanya
            kekurangan nutrisi atau tumbuh di kondisi cahaya yang kurang ideal.
            Saat ditanam, batang lemah akan kesulitan menopang pertumbuhan
            tanaman.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-2">
            3. Akar Terlalu Padat, Hitam, atau Busuk
          </h2>
          <p>
            Akar yang sehat biasanya berwarna putih atau cokelat muda, dan
            menyebar merata di media tanam. Jika akar terlihat gelap, bau tidak
            sedap, atau menggumpal di dasar polybag, itu artinya bibit sudah
            terlalu lama dibiarkan tanpa dipindah. Akar busuk akan menghambat
            penyerapan air dan nutrisi, membuat tanaman mudah mati setelah
            dipindahkan.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-2">
            4. Media Tanam Terlalu Kering atau Becek
          </h2>
          <p>
            Media tanam yang terlalu kering bisa menyebabkan akar kekurangan
            oksigen, sementara media yang terlalu basah membuat akar mudah
            busuk. Bibit dengan kondisi media seperti ini menandakan kurangnya
            perawatan atau penyiraman yang tidak seimbang sejak awal.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-2">
            5. Warna Bibit Tidak Normal
          </h2>
          <p>
            Jika bibit tampak kekuningan, keunguan, atau memiliki bercak hitam
            di daun dan batang, itu bisa jadi tanda serangan penyakit jamur atau
            bakteri. Tanaman seperti ini sering gagal tumbuh meski sudah
            dipindahkan ke lahan baru.
          </p>

          <h2 className="text-xl font-semibold text-green-600 mt-10 mb-2">
            🌿 Kesimpulan
          </h2>
          <p>
            Jangan tergiur harga murah tanpa memperhatikan kondisi fisik bibit.
            Bibit yang sehat seharusnya terlihat segar, batangnya kokoh, dan
            akarnya kuat. Dengan mengenali tanda-tanda bibit yang tidak layak
            tanam sejak awal, kamu bisa menghindari kerugian waktu dan biaya,
            serta memastikan tanamanmu tumbuh dengan optimal.
          </p>

          <p className="text-green-700 font-medium mt-6">
            Ingat, keberhasilan berkebun selalu dimulai dari langkah kecil yang
            bijak: memilih bibit yang tepat. 🌱
          </p>
        </article>
      </main>
      <ChatWindow/>
      {/* Footer */}
      <Footer />
    </>
  );
}

export default CiriBibitTidakLayak;
