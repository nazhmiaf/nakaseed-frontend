import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/Homepage";
import TipsMemilihBibit from "./pages/blog/TipsMemilihBibit";
import CiriBibitTidakLayak from "./pages/blog/CiriBibitTidakLayak";
import CaraMenyemaiBibit from "./pages/blog/CaraMenyemaiBibit";
import TentangKami from './pages/TentangKami';
import Produk from './pages/Produk';
import ProdukDetail from "./pages/ProdukDetail";


function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route 
          path="/blog/tips-memilih-bibit" 
          element={<TipsMemilihBibit />} 
        />
        <Route 
          path="/blog/ciri-bibit-tidak-layak" 
          element={<CiriBibitTidakLayak />} 
        />
        <Route 
          path="/blog/cara-menyemai-bibit" 
          element={<CaraMenyemaiBibit />} 
        />
        <Route path="/tentang" element={<TentangKami />} />
        <Route path="/produk" element={<Produk />} />
        <Route path="/produkDetail/:id" element={<ProdukDetail/>} />
      </Routes>
    </Router>
  );

   // return <h1 style={{ color: 'black', textAlign: 'center' }}>React Berhasil Jalan ✅</h1>;
}

export default App;
