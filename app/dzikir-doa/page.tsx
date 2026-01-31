'use client';

import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Modal Component for detailed dzikir and doa information
interface DzikirDoaCategory {
  title: string;
  description: string;
  icon: string;
  color: string;
  items: string[];
  doa?: string[];
  niat?: string[];
  detailedTopics?: string[];
  tips?: string[];
}

const DzikirDoaModal = ({ category, isOpen, onClose }: { category: DzikirDoaCategory | null; isOpen: boolean; onClose: () => void }) => {
  if (!isOpen || !category) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className={`bg-gradient-to-r ${category.color} p-6 rounded-t-2xl`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                <span className="text-white text-3xl">{category.icon}</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{category.title}</h2>
                <p className="text-white text-opacity-90">{category.description}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          {/* Doa Section */}
          {category.doa && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white mr-3">📿</span>
                Doa-Doa yang Dianjurkan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {category.doa.map((doa: string, index: number) => (
                  <div key={index} className="bg-white dark:bg-gray-900 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700">
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{doa}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Niat Section */}
          {category.niat && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-700 dark:to-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white mr-3">🎯</span>
                Niat Amalan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {category.niat.map((niat: string, index: number) => (
                  <div key={index} className="bg-white dark:bg-gray-900 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700">
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed font-mono">{niat}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Detailed Topics */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-800 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white mr-3">📋</span>
              Panduan Lengkap
            </h3>
            <div className="space-y-4">
              {category.items.map((item, index) => (
                <div key={index} className="bg-white dark:bg-gray-900 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">{item}</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {category.detailedTopics?.[index] || `Panduan lengkap tentang ${item.toLowerCase()}.`}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tips Section */}
          {category.tips && (
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-gray-700 dark:to-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white mr-3">💡</span>
                Tips dan Panduan
              </h3>
              <ul className="space-y-2">
                {category.tips.map((tip: string, index: number) => (
                  <li key={index} className="flex items-start space-x-3">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-gray-700 dark:text-gray-300 text-sm">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-b-2xl border-t border-gray-200 dark:border-gray-700">
          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-white rounded-full hover:bg-gray-400 dark:hover:bg-gray-600 transition-colors"
            >
              Tutup
            </button>
            <button
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
            >
              Simpan Panduan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function DzikirDoa() {
  const [selectedCategory, setSelectedCategory] = useState<DzikirDoaCategory | null>(null);
  
  // Ambil data dzikir dan doa dari localStorage jika ada
  const [dzikirCategories, setDzikirCategories] = useState<DzikirDoaCategory[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('dzikirList');
      return saved ? JSON.parse(saved) : [
        {
          title: 'Dzikir Pagi',
          description: 'Dzikir-dzikir yang dianjurkan dibaca di waktu pagi hari',
          icon: '🌅',
          color: 'from-yellow-400 to-orange-500',
          items: [
            // Admin akan mengisi dzikir-dzikir ini melalui panel admin
            // Contoh: 'Subhanallahil adzim wa bihamdih'
          ]
        },
        {
          title: 'Dzikir Petang',
          description: 'Dzikir-dzikir yang dianjurkan dibaca di waktu petang hari',
          icon: '🌆',
          color: 'from-purple-500 to-pink-600',
          items: [
            // Admin akan mengisi dzikir-dzikir ini melalui panel admin
            // Contoh: 'Subhanallahil adzim wa bihamdih'
          ]
        },
        {
          title: 'Dzikir Setelah Shalat',
          description: 'Dzikir-dzikir yang dianjurkan setelah selesai shalat',
          icon: '🕋',
          color: 'from-blue-500 to-blue-600',
          items: [
            // Admin akan mengisi dzikir-dzikir ini melalui panel admin
            // Contoh: 'Subhanallah 33 kali'
          ]
        },
        {
          title: 'Dzikir Malam',
          description: 'Dzikir-dzikir yang dianjurkan dibaca di waktu malam hari',
          icon: '🌙',
          color: 'from-indigo-500 to-purple-600',
          items: [
            // Admin akan mengisi dzikir-dzikir ini melalui panel admin
            // Contoh: 'La ilaha illallah'
          ]
        }
      ];
    }
    return [];
  });

  const [doaCategories, setDoaCategories] = useState<DzikirDoaCategory[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('doaList');
      return saved ? JSON.parse(saved) : [
        {
          title: 'Doa Sehari-hari',
          description: 'Doa-doa yang sering digunakan dalam aktivitas sehari-hari',
          icon: '🤲',
          color: 'from-green-500 to-teal-600',
          items: [
            // Admin akan mengisi doa-doa ini melalui panel admin
            // Contoh: 'Doa masuk rumah'
          ]
        },
        {
          title: 'Doa Keselamatan',
          description: 'Doa-doa untuk memohon keselamatan dan perlindungan',
          icon: '🛡️',
          color: 'from-red-500 to-orange-600',
          items: [
            // Admin akan mengisi doa-doa ini melalui panel admin
            // Contoh: 'Doa perlindungan dari kejahatan'
          ]
        },
        {
          title: 'Doa Pembuka Hati',
          description: 'Doa-doa untuk membuka hati dan pikiran',
          icon: '❤️',
          color: 'from-pink-500 to-red-600',
          items: [
            // Admin akan mengisi doa-doa ini melalui panel admin
            // Contoh: 'Doa ilmu yang bermanfaat'
          ]
        }
      ];
    }
    return [];
  });

  // Update dzikirCategories when component mounts
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('dzikirList');
      if (saved) {
        setDzikirCategories(JSON.parse(saved));
      }
    }
  }, []);

  // Update doaCategories when component mounts
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('doaList');
      if (saved) {
        setDoaCategories(JSON.parse(saved));
      }
    }
  }, []);

  // Admin-added doas would be fetched from database
  const adminAddedDoas = [
    {
      id: 1,
      title: 'Doa Setelah Sholat',
      arabic: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ ذَا الْجَلَالِ وَالْإِكْرَامِ',
      latin: 'Allahumma antas salam wa minkas salam, tabarakta dzal jalaali wal ikhram',
      translation: 'Ya Allah, Engkau adalah Maha Pemberi keselamatan dan dari-Mu pula datangnya keselamatan. Maha Suci Engkau, wahai Dzat Yang Maha Agung dan Maha Mulia.',
      category: 'Setelah Sholat',
      time: 'Setelah sholat fardhu'
    },
    {
      id: 2,
      title: 'Doa Sebelum Makan',
      arabic: 'بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ',
      latin: 'Bismillahi wa ala barakatillah',
      translation: 'Dengan nama Allah dan dengan berkah Allah.',
      category: 'Sebelum Makan',
      time: 'Sebelum makan'
    },
    {
      id: 3,
      title: 'Doa Setelah Makan',
      arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مِنَ الْمُسْلِمِينَ',
      latin: 'Alhamdulillahil ladzi ath-amana wa saqana wa ja alana minal muslimin',
      translation: 'Segala puji bagi Allah yang telah memberi makanan dan minuman kepada kami serta menjadikan kami termasuk golongan orang-orang Islam.',
      category: 'Setelah Makan',
      time: 'Setelah makan'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Dzikir & Doa
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Kumpulan dzikir dan doa harian yang bisa Anda baca setiap saat 
            untuk mendekatkan diri kepada Allah SWT
          </p>
        </div>

        {/* Dzikir Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Dzikir Harian
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {dzikirCategories.map((category, index) => (
              <div key={index} className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 group">
                <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-white text-2xl">{category.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 text-center">{category.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center mb-6 leading-relaxed">
                  {category.description}
                </p>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-center">Contoh Dzikir:</h4>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    {category.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center space-x-3">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 text-center">
                  <button 
                    onClick={() => setSelectedCategory(category)}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                  >
                    Baca Selengkapnya
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Doa Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Doa Harian
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {doaCategories.map((category, index) => (
              <div key={index} className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 group">
                <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-white text-2xl">{category.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 text-center">{category.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center mb-6 leading-relaxed">
                  {category.description}
                </p>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-center">Contoh Doa:</h4>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    {category.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center space-x-3">
                        <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 text-center">
                  <button 
                    onClick={() => setSelectedCategory(category)}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                  >
                    Baca Selengkapnya
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      <Footer />

      {/* Modal Component */}
      <DzikirDoaModal 
        category={selectedCategory!} 
        isOpen={!!selectedCategory} 
        onClose={() => setSelectedCategory(null)} 
      />
    </div>
  );
}
