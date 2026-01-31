'use client';

import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

interface Doa {
  id: number;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
}

interface Amalan {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
}

interface Dzikir {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  items: string[];
}

interface AmalanSunnah {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  practices: string[];
}

interface PanduanIbadah {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  topics: string[];
}

interface Artikel {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
  content: string;
}

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('admin123'); // Default password
  
  // Doa data
  const [doaList, setDoaList] = useState<Doa[]>([]);

  // Amalan Harian data
  const [amalanList, setAmalanList] = useState<Amalan[]>([]);

  // Dzikir data
  const [dzikirList, setDzikirList] = useState<Dzikir[]>([]);

  // Amalan Sunnah data
  const [amalanSunnahList, setAmalanSunnahList] = useState<AmalanSunnah[]>([]);

  // Panduan Ibadah data
  const [panduanIbadahList, setPanduanIbadahList] = useState<PanduanIbadah[]>([]);

  // Artikel data
  const [artikelList, setArtikelList] = useState<Artikel[]>([]);

  const [newDoa, setNewDoa] = useState({
    title: '',
    arabic: '',
    latin: '',
    translation: ''
  });

  const [newAmalan, setNewAmalan] = useState({
    title: '',
    description: '',
    icon: '',
    color: ''
  });

  const [newDzikir, setNewDzikir] = useState({
    title: '',
    description: '',
    icon: '',
    color: '',
    items: ['']
  });

  const [newAmalanSunnah, setNewAmalanSunnah] = useState({
    title: '',
    description: '',
    icon: '',
    color: '',
    practices: ['']
  });

  const [newPanduanIbadah, setNewPanduanIbadah] = useState({
    title: '',
    description: '',
    icon: '',
    color: '',
    topics: ['']
  });

  const [newArtikel, setNewArtikel] = useState({
    title: '',
    excerpt: '',
    category: '',
    date: '',
    readTime: '',
    image: '',
    author: '',
    content: ''
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === currentPassword) {
      setIsAuthenticated(true);
    } else {
      alert('Password salah!');
    }
  };


  const handleAddDoa = (e: React.FormEvent) => {
    e.preventDefault();
    if (newDoa.title && newDoa.arabic && newDoa.latin && newDoa.translation) {
      const newDoaItem = {
        id: Date.now(),
        ...newDoa
      };
      setDoaList([...doaList, newDoaItem]);
      setNewDoa({ title: '', arabic: '', latin: '', translation: '' });
      alert('Doa berhasil ditambahkan!');
    } else {
      alert('Semua field harus diisi!');
    }
  };

  const handleAddAmalan = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAmalan.title && newAmalan.description && newAmalan.icon && newAmalan.color) {
      const newAmalanItem = {
        id: Date.now(),
        ...newAmalan
      };
      setAmalanList([...amalanList, newAmalanItem]);
      setNewAmalan({ title: '', description: '', icon: '', color: '' });
      alert('Amalan berhasil ditambahkan!');
    } else {
      alert('Semua field harus diisi!');
    }
  };

  const handleAddDzikir = (e: React.FormEvent) => {
    e.preventDefault();
    if (newDzikir.title && newDzikir.description && newDzikir.icon && newDzikir.color && newDzikir.items[0]) {
      const newDzikirItem = {
        id: Date.now(),
        ...newDzikir
      };
      setDzikirList([...dzikirList, newDzikirItem]);
      setNewDzikir({ title: '', description: '', icon: '', color: '', items: [''] });
      alert('Dzikir berhasil ditambahkan!');
    } else {
      alert('Semua field harus diisi!');
    }
  };

  const handleDeleteDoa = (id: number) => {
    if (confirm('Yakin ingin menghapus doa ini?')) {
      setDoaList(doaList.filter(doa => doa.id !== id));
    }
  };

  const handleDeleteAmalan = (id: number) => {
    if (confirm('Yakin ingin menghapus amalan ini?')) {
      setAmalanList(amalanList.filter(amalan => amalan.id !== id));
    }
  };

  const handleDeleteDzikir = (id: number) => {
    if (confirm('Yakin ingin menghapus dzikir ini?')) {
      setDzikirList(dzikirList.filter(dzikir => dzikir.id !== id));
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <Header />
        <main className="max-w-md mx-auto mt-20 px-4 py-8">
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">🔒</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Admin Panel</h1>
              <p className="text-gray-600 dark:text-gray-300">Masukkan password untuk mengakses panel admin</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Password Admin
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Masukkan password admin"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
              >
                Masuk
              </button>
            </form>

            <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              {/* <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Catatan:</h3> */}
              {/* <p className="text-sm text-gray-600 dark:text-gray-300">
                Password default: <span className="font-mono bg-white dark:bg-gray-600 px-2 py-1 rounded">admin123</span>
              </p> */}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Admin Panel</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">Kelola konten aplikasi secara manual</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Add New Doa */}
          <div className="lg:col-span-1 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Tambah Doa Baru</h2>
            <form onSubmit={handleAddDoa} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Judul Doa
                </label>
                <input
                  type="text"
                  value={newDoa.title}
                  onChange={(e) => setNewDoa({...newDoa, title: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: Doa Sebelum Makan"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Doa (Arabic)
                </label>
                <textarea
                  value={newDoa.arabic}
                  onChange={(e) => setNewDoa({...newDoa, arabic: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 font-arabic text-right"
                  placeholder="اَللّهُمَّ بَارِكْ لَنَا فِيْمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Latin
                </label>
                <input
                  type="text"
                  value={newDoa.latin}
                  onChange={(e) => setNewDoa({...newDoa, latin: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Allahumma barik lana fi ma razaqtana wa qina adzaban-nar"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Arti/Translation
                </label>
                <input
                  type="text"
                  value={newDoa.translation}
                  onChange={(e) => setNewDoa({...newDoa, translation: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Ya Allah, berkahilah kami dalam rezeki yang Engkau berikan kepada kami dan peliharalah kami dari siksa neraka"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
              >
                Tambah Doa
              </button>
            </form>
          </div>

          {/* Add New Amalan */}
          <div className="lg:col-span-1 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Tambah Amalan Harian</h2>
            <form onSubmit={handleAddAmalan} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Judul Amalan
                </label>
                <input
                  type="text"
                  value={newAmalan.title}
                  onChange={(e) => setNewAmalan({...newAmalan, title: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: Shalat Dhuha"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Deskripsi
                </label>
                <textarea
                  value={newAmalan.description}
                  onChange={(e) => setNewAmalan({...newAmalan, description: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Deskripsi amalan harian"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Icon (Emoji)
                </label>
                <input
                  type="text"
                  value={newAmalan.icon}
                  onChange={(e) => setNewAmalan({...newAmalan, icon: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: 🕌"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Gradient Warna
                </label>
                <input
                  type="text"
                  value={newAmalan.color}
                  onChange={(e) => setNewAmalan({...newAmalan, color: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: from-blue-500 to-blue-600"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
              >
                Tambah Amalan
              </button>
            </form>
          </div>

          {/* Add New Dzikir */}
          <div className="lg:col-span-1 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Tambah Dzikir Baru</h2>
            <form onSubmit={handleAddDzikir} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Judul Dzikir
                </label>
                <input
                  type="text"
                  value={newDzikir.title}
                  onChange={(e) => setNewDzikir({...newDzikir, title: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: Dzikir Pagi"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Deskripsi
                </label>
                <textarea
                  value={newDzikir.description}
                  onChange={(e) => setNewDzikir({...newDzikir, description: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Deskripsi dzikir"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Icon (Emoji)
                </label>
                <input
                  type="text"
                  value={newDzikir.icon}
                  onChange={(e) => setNewDzikir({...newDzikir, icon: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: 🌅"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Gradient Warna
                </label>
                <input
                  type="text"
                  value={newDzikir.color}
                  onChange={(e) => setNewDzikir({...newDzikir, color: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: from-yellow-400 to-orange-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Contoh Dzikir (Item pertama)
                </label>
                <input
                  type="text"
                  value={newDzikir.items[0]}
                  onChange={(e) => setNewDzikir({...newDzikir, items: [e.target.value]})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: Subhanallahil adzim wa bihamdih"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
              >
                Tambah Dzikir
              </button>
            </form>
          </div>

          {/* Add New Amalan Sunnah */}
          <div className="lg:col-span-1 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Tambah Amalan Sunnah</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              if (newAmalanSunnah.title && newAmalanSunnah.description && newAmalanSunnah.icon && newAmalanSunnah.color && newAmalanSunnah.practices[0]) {
                const newAmalanSunnahItem = {
                  id: Date.now(),
                  ...newAmalanSunnah
                };
                setAmalanSunnahList([...amalanSunnahList, newAmalanSunnahItem]);
                setNewAmalanSunnah({ title: '', description: '', icon: '', color: '', practices: [''] });
                alert('Amalan Sunnah berhasil ditambahkan!');
              } else {
                alert('Semua field harus diisi!');
              }
            }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Judul Amalan Sunnah
                </label>
                <input
                  type="text"
                  value={newAmalanSunnah.title}
                  onChange={(e) => setNewAmalanSunnah({...newAmalanSunnah, title: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: Shalat Sunnah Rawatib"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Deskripsi
                </label>
                <textarea
                  value={newAmalanSunnah.description}
                  onChange={(e) => setNewAmalanSunnah({...newAmalanSunnah, description: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Deskripsi amalan sunnah"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Icon (Emoji)
                </label>
                <input
                  type="text"
                  value={newAmalanSunnah.icon}
                  onChange={(e) => setNewAmalanSunnah({...newAmalanSunnah, icon: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: 🕌"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Gradient Warna
                </label>
                <input
                  type="text"
                  value={newAmalanSunnah.color}
                  onChange={(e) => setNewAmalanSunnah({...newAmalanSunnah, color: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: from-green-500 to-teal-600"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Contoh Amalan (Item pertama)
                </label>
                <input
                  type="text"
                  value={newAmalanSunnah.practices[0]}
                  onChange={(e) => setNewAmalanSunnah({...newAmalanSunnah, practices: [e.target.value]})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: Shalat Dhuha 2 rakaat"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
              >
                Tambah Amalan Sunnah
              </button>
            </form>
          </div>

          {/* Add New Panduan Ibadah */}
          <div className="lg:col-span-1 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Tambah Panduan Ibadah</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              if (newPanduanIbadah.title && newPanduanIbadah.description && newPanduanIbadah.icon && newPanduanIbadah.color && newPanduanIbadah.topics[0]) {
                const newPanduanIbadahItem = {
                  id: Date.now(),
                  ...newPanduanIbadah
                };
                setPanduanIbadahList([...panduanIbadahList, newPanduanIbadahItem]);
                setNewPanduanIbadah({ title: '', description: '', icon: '', color: '', topics: [''] });
                alert('Panduan Ibadah berhasil ditambahkan!');
              } else {
                alert('Semua field harus diisi!');
              }
            }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Judul Panduan
                </label>
                <input
                  type="text"
                  value={newPanduanIbadah.title}
                  onChange={(e) => setNewPanduanIbadah({...newPanduanIbadah, title: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: Panduan Shalat"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Deskripsi
                </label>
                <textarea
                  value={newPanduanIbadah.description}
                  onChange={(e) => setNewPanduanIbadah({...newPanduanIbadah, description: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Deskripsi panduan ibadah"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Icon (Emoji)
                </label>
                <input
                  type="text"
                  value={newPanduanIbadah.icon}
                  onChange={(e) => setNewPanduanIbadah({...newPanduanIbadah, icon: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: 🕌"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Gradient Warna
                </label>
                <input
                  type="text"
                  value={newPanduanIbadah.color}
                  onChange={(e) => setNewPanduanIbadah({...newPanduanIbadah, color: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: from-blue-500 to-purple-600"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Topik Panduan (Item pertama)
                </label>
                <input
                  type="text"
                  value={newPanduanIbadah.topics[0]}
                  onChange={(e) => setNewPanduanIbadah({...newPanduanIbadah, topics: [e.target.value]})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: Tata Cara Wudhu"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
              >
                Tambah Panduan Ibadah
              </button>
            </form>
          </div>

          {/* Add New Artikel */}
          <div className="lg:col-span-1 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Tambah Artikel Baru</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              if (newArtikel.title && newArtikel.excerpt && newArtikel.category && newArtikel.date && newArtikel.readTime && newArtikel.image && newArtikel.author && newArtikel.content) {
                const newArtikelItem = {
                  id: Date.now(),
                  ...newArtikel
                };
                setArtikelList([...artikelList, newArtikelItem]);
                setNewArtikel({ title: '', excerpt: '', category: '', date: '', readTime: '', image: '', author: '', content: '' });
                alert('Artikel berhasil ditambahkan!');
              } else {
                alert('Semua field harus diisi!');
              }
            }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Judul Artikel
                </label>
                <input
                  type="text"
                  value={newArtikel.title}
                  onChange={(e) => setNewArtikel({...newArtikel, title: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: Keutamaan Shalat Dhuha"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Ringkasan
                </label>
                <textarea
                  value={newArtikel.excerpt}
                  onChange={(e) => setNewArtikel({...newArtikel, excerpt: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Ringkasan artikel"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Kategori
                </label>
                <input
                  type="text"
                  value={newArtikel.category}
                  onChange={(e) => setNewArtikel({...newArtikel, category: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: Shalat"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tanggal
                </label>
                <input
                  type="text"
                  value={newArtikel.date}
                  onChange={(e) => setNewArtikel({...newArtikel, date: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: 28 Januari 2024"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Waktu Baca
                </label>
                <input
                  type="text"
                  value={newArtikel.readTime}
                  onChange={(e) => setNewArtikel({...newArtikel, readTime: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: 5 menit"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  URL Gambar
                </label>
                <input
                  type="text"
                  value={newArtikel.image}
                  onChange={(e) => setNewArtikel({...newArtikel, image: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: https://example.com/image.jpg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Penulis
                </label>
                <input
                  type="text"
                  value={newArtikel.author}
                  onChange={(e) => setNewArtikel({...newArtikel, author: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Contoh: Ustadz Ahmad"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Konten Artikel
                </label>
                <textarea
                  value={newArtikel.content}
                  onChange={(e) => setNewArtikel({...newArtikel, content: e.target.value})}
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Isi artikel lengkap dalam format HTML"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
              >
                Tambah Artikel
              </button>
            </form>
          </div>
        </div>


        {/* Logout Button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => {
              setIsAuthenticated(false);
              setPassword('');
            }}
            className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
          >
            Keluar
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}