'use client';

import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Modal Component for detailed article content
const ArticleModal = ({ article, isOpen, onClose }: { article: any; isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">{article.title}</h2>
              <div className="flex items-center gap-4 text-blue-100 text-sm">
                <span>{article.date}</span>
                <span>•</span>
                <span>{article.readTime}</span>
                <span>•</span>
                <span>{article.category}</span>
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

        <div className="p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
              {article.author.charAt(0)}
            </div>
            <div>
              <span className="font-medium text-gray-900 dark:text-white">Oleh: {article.author}</span>
              <span className="block text-sm text-gray-600 dark:text-gray-400">Penulis Spiritual</span>
            </div>
          </div>

          <div className="prose prose-lg max-w-none dark:prose-invert">
            <div dangerouslySetInnerHTML={{ __html: article.content }} />
          </div>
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
              Bagikan Artikel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface Article {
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

export default function Artikel() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  
  // Ambil artikel dari localStorage jika ada
  const [articles, setArticles] = useState<Article[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('artikelList');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  // Update articles when component mounts
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('artikelList');
      if (saved) {
        setArticles(JSON.parse(saved));
      }
    }
  }, []);

  const categories = [
    'Semua', 'Shalat', 'Puasa', 'Dzikir', 'Sedekah', 'Haji & Umroh', 'Qurban', 'Motivasi', 'Tips'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Artikel Spiritual
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Temukan artikel-artikel inspiratif tentang ibadah, amalan, dan 
            motivasi spiritual untuk meningkatkan kualitas keimanan Anda
          </p>
        </div>

        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              className="px-4 py-2 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-white/50 dark:border-gray-700/50 hover:bg-blue-500 hover:text-white dark:hover:bg-blue-600 transition-all duration-300"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article key={article.id} className="bg-gradient-to-br from-white/80 to-white/60 dark:from-gray-800/80 dark:to-gray-900/60 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border border-white/60 dark:border-gray-700/60 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group">
              <div className="relative p-6">
                {/* Decorative corner accents */}
                <div className="absolute top-0 left-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/50 dark:to-purple-900/50 rounded-br-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-green-100 to-yellow-100 dark:from-green-900/50 dark:to-yellow-900/50 rounded-tl-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></span>
                    {article.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-gradient-to-r from-green-500 to-yellow-500 rounded-full"></span>
                    {article.readTime}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 leading-tight">
                  {article.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed text-sm">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {article.author.charAt(0)}
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Oleh: {article.author}</span>
                      <span className="block text-xs text-gray-500 dark:text-gray-400">{article.category}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedArticle(article)}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300 inline-block text-center"
                  >
                    Baca Selengkapnya
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Dapatkan Artikel Terbaru
          </h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Langganan newsletter kami untuk mendapatkan artikel-artikel spiritual 
            terbaru langsung di email Anda setiap minggunya.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Masukkan email Anda"
              className="flex-1 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-6 py-3 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300">
              Berlangganan
            </button>
          </div>
        </div>
      </main>

      <Footer />

      {/* Modal Component */}
      <ArticleModal 
        article={selectedArticle} 
        isOpen={!!selectedArticle} 
        onClose={() => setSelectedArticle(null)} 
      />
    </div>
  );
}
