'use client';

export default function Newsletter() {
  return (
    <section className="bg-gradient-to-r from-blue-500 to-purple-600 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Dapatkan Update Spiritual
        </h2>
        <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
          Bergabunglah dengan newsletter kami untuk mendapatkan tips spiritual, 
          dzikir harian, dan panduan ibadah langsung di inbox Anda.
        </p>
        
        <div className="bg-white rounded-full p-2 flex items-center max-w-md mx-auto shadow-lg">
          <input
            type="email"
            placeholder="Masukkan email Anda"
            className="flex-1 bg-transparent border-0 outline-none text-gray-800 px-4 py-3 text-sm"
          />
          <button className="bg-gradient-to-r from-blue-600 to-purple-700 text-white px-6 py-3 rounded-full font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
            Berlangganan
          </button>
        </div>
        
        <p className="text-blue-200 text-sm mt-4">
          Kami menghargai privasi Anda. Tidak ada spam, hanya konten spiritual yang bermanfaat.
        </p>
      </div>
    </section>
  );
}