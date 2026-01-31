'use client';

import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Tentang() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Tentang Kami
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Amalan Muslim adalah aplikasi spiritual yang dirancang khusus untuk 
            membantu Anda dalam menjalankan ibadah dan amalan harian dengan mudah, 
            teratur, dan penuh keberkahan
          </p>
        </div>

        {/* Our Mission */}
        <section className="mb-16">
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Misi Kami
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
                  Kami percaya bahwa setiap muslim ingin menjalankan ibadah dan amalan 
                  harian dengan kualitas terbaik. Namun, kesibukan dan rutinitas harian 
                  seringkali membuat kita lupa atau kewalahan dalam mengatur jadwal ibadah.
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                  Oleh karena itu, kami hadir untuk menjadi teman spiritual Anda, 
                  membantu Anda tetap konsisten dalam menjalankan ibadah dan amalan 
                  harian dengan panduan yang jelas dan mudah diakses.
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-xl p-8">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-2xl">🌟</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    Membantu Umat Muslim
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Menjadi platform terpercaya dalam membimbing ibadah dan amalan harian
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Vision */}
        <section className="mb-16">
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Visi Kami
            </h2>
            <div className="text-center">
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed max-w-4xl mx-auto">
                Menjadi aplikasi spiritual terdepan yang membantu jutaan muslim di seluruh dunia 
                dalam meningkatkan kualitas ibadah dan kehidupan spiritual mereka, 
                menciptakan generasi muslim yang lebih taat, berilmu, dan berakhlak mulia.
              </p>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Nilai-Nilai Kami
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50 text-center hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">📚</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Ilmu yang Benar</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Kami selalu mengutamakan kebenaran ilmu syariah dalam setiap konten 
                dan panduan yang kami sajikan.
              </p>
            </div>
            
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50 text-center hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">❤️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Kemudahan dan Kepedulian</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Kami percaya bahwa ibadah seharusnya mudah dan menyenangkan. 
                Oleh karena itu, kami selalu berusaha membuat aplikasi ini 
                mudah digunakan dan ramah bagi semua pengguna.
              </p>
            </div>
            
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50 text-center hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">🔄</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Konsistensi dan Peningkatan</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Kami terus berusaha meningkatkan kualitas aplikasi dan konten 
                kami untuk memberikan pengalaman terbaik bagi pengguna.
              </p>
            </div>
          </div>
        </section>

        {/* Our Team */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Tim Kami
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Ahmad Fauzi', role: 'Founder & CEO', expertise: 'Teknologi & Pengembangan' },
              { name: 'Ustadz Muhammad', role: 'Konsultan Syariah', expertise: 'Ilmu Agama & Fatwa' },
              { name: 'Fatimah Azzahra', role: 'Content Creator', expertise: 'Pendidikan & Motivasi' },
              { name: 'Budi Santoso', role: 'CTO', expertise: 'Engineering & UX/UI' }
            ].map((member, index) => (
              <div key={index} className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 dark:border-gray-700/50 text-center hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl">{member.name.charAt(0)}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{member.name}</h3>
                <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{member.expertise}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section>
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">
              Mari Bergabung dengan Kami
            </h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Kami selalu terbuka untuk masukan, saran, dan kerjasama. 
              Jika Anda memiliki pertanyaan atau ingin berkontribusi, 
              jangan ragu untuk menghubungi kami.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300">
                Hubungi Kami
              </button>
              <button className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-colors duration-300">
                Berlangganan Newsletter
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}