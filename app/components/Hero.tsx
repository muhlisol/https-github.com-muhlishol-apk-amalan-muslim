'use client';

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center">
        {/* Status Badge */}
        <div className="mb-8">
          <div className="inline-flex items-center space-x-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-white/50 dark:border-gray-700/50">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Aplikasi Spiritual Terbaik</span>
          </div>
        </div>
        
        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Amalan</span>
          <br />
          <span className="text-gray-600 dark:text-gray-300">Muslim</span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Aplikasi amalan harian muslim yang membantu Anda menjalankan ibadah dan dzikir sehari-hari 
          dengan mudah, teratur, dan penuh keberkahan. Jadikan setiap hari Anda lebih bermakna.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
            Mulai Sekarang
          </button>
          <button className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold px-8 py-4 rounded-full hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300">
            Pelajari Lebih
          </button>
        </div>
        
        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <span className="text-white text-xl">📿</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 text-center">Amalan Harian</h3>
            <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
              Laksanakan shalat, puasa, dan sedekah dengan panduan yang jelas dan terjadwal. 
              Dapatkan pengingat spiritual setiap hari.
            </p>
          </div>
          
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <span className="text-white text-xl">🤲</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 text-center">Dzikir & Doa</h3>
            <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
              Kumpulan dzikir dan doa harian yang dapat Anda baca setiap saat. 
              Temukan ketenangan dalam setiap kalimat.
            </p>
          </div>
          
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <span className="text-white text-xl">📖</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 text-center">Panduan Ibadah</h3>
            <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
              Panduan lengkap tentang tata cara ibadah dan amalan sunnah. 
              Pelajari dengan mudah dan praktis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}