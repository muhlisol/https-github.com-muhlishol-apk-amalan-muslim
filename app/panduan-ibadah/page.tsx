'use client';

import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Modal Component for detailed ibadah information
interface IbadahCategory {
  title: string;
  description: string;
  icon: string;
  color: string;
  topics: string[];
  doa?: string[];
  niat?: string[];
  detailedTopics?: string[];
  tips?: string[];
}

const IbadahModal = ({ category, isOpen, onClose }: { category: IbadahCategory; isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;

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
                Niat Ibadah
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
              {category.topics.map((topic: string, index: number) => (
                <div key={index} className="bg-white dark:bg-gray-900 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">{topic}</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {category.detailedTopics?.[index] || `Panduan lengkap tentang ${topic.toLowerCase()}.`}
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

export default function PanduanIbadah() {
  const [selectedCategory, setSelectedCategory] = useState<IbadahCategory | null>(null);
  
  // Ambil data panduan ibadah dari localStorage jika ada
  const [ibadahCategories, setIbadahCategories] = useState<IbadahCategory[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('panduanIbadahList');
      return saved ? JSON.parse(saved) : [
        {
          title: 'Shalat',
          description: 'Panduan lengkap tata cara shalat wajib dan sunnah',
          icon: '🕋',
          color: 'from-blue-500 to-blue-600',
          topics: [
            // Admin akan mengisi topik-topik ini melalui panel admin
            // Contoh: 'Syarat dan rukun shalat'
          ]
        },
        {
          title: 'Puasa',
          description: 'Panduan lengkap berpuasa di bulan Ramadhan dan puasa sunnah',
          icon: '🌙',
          color: 'from-purple-500 to-pink-600',
          topics: [
            // Admin akan mengisi topik-topik ini melalui panel admin
            // Contoh: 'Syarat dan rukun puasa'
          ]
        },
        {
          title: 'Zakat',
          description: 'Panduan lengkap tentang zakat mal dan zakat fitrah',
          icon: '💝',
          color: 'from-green-500 to-teal-600',
          topics: [
            // Admin akan mengisi topik-topik ini melalui panel admin
            // Contoh: 'Syarat wajib zakat'
          ]
        },
        {
          title: 'Haji & Umroh',
          description: 'Panduan lengkap ibadah haji dan umroh',
          icon: '✈️',
          color: 'from-orange-500 to-red-600',
          topics: [
            // Admin akan mengisi topik-topik ini melalui panel admin
            // Contoh: 'Rukun dan wajib haji'
          ]
        },
        {
          title: 'Qurban & Aqiqah',
          description: 'Panduan lengkap tentang ibadah qurban dan aqiqah',
          icon: '🐄',
          color: 'from-yellow-500 to-orange-600',
          topics: [
            // Admin akan mengisi topik-topik ini melalui panel admin
            // Contoh: 'Syarat hewan qurban'
          ]
        },
        {
          title: 'Wudhu & Tayamum',
          description: 'Panduan lengkap tata cara wudhu dan tayamum',
          icon: '💧',
          color: 'from-indigo-500 to-purple-600',
          topics: [
            // Admin akan mengisi topik-topik ini melalui panel admin
            // Contoh: 'Syarat dan rukun wudhu'
          ]
        }
      ];
    }
    return [];
  });

  // Update ibadahCategories when component mounts
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('panduanIbadahList');
      if (saved) {
        setIbadahCategories(JSON.parse(saved));
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Panduan Ibadah
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Panduan lengkap tentang tata cara ibadah dan amalan sunnah 
            yang bisa Anda pelajari dengan mudah dan praktis
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ibadahCategories.map((category, index) => (
            <div key={index} className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 group">
              <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                <span className="text-white text-2xl">{category.icon}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 text-center">{category.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center mb-6 leading-relaxed">
                {category.description}
              </p>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-center">Topik Pembahasan:</h4>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  {category.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-center space-x-3">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 text-center">
                <button 
                  onClick={() => setSelectedCategory(category)}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                >
                  Pelajari Selengkapnya
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Tips Section */}
        <div className="mt-16 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Tips Belajar Panduan Ibadah
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white">📚</span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Belajar Bertahap</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Pelajari satu ibadah terlebih dahulu sebelum beralih ke ibadah lainnya
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white">📹</span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Praktik Langsung</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Praktikkan langsung setelah mempelajari panduan yang ada
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white">❓</span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Tanya Ustadz</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Jangan ragu bertanya kepada ustadz atau orang yang lebih paham
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white">🔄</span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Ulangi Berkali-kali</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Ulangi pembelajaran untuk memperdalam pemahaman Anda
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Modal Component */}
      <IbadahModal 
        category={selectedCategory!} 
        isOpen={!!selectedCategory} 
        onClose={() => setSelectedCategory(null)} 
      />
    </div>
  );
}
