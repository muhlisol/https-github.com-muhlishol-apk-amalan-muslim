"use client";

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import FeatureCard from './components/FeatureCard';
import StatsCard from './components/StatsCard';
import TestimonialCard from './components/TestimonialCard';
import Newsletter from './components/Newsletter';

export default function Home() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [prayerTimes, setPrayerTimes] = useState({
    fajr: '04:30',
    dhuhr: '12:15',
    asr: '15:30',
    maghrib: '18:10',
    isha: '19:45'
  });
  const [nextPrayer, setNextPrayer] = useState('');
  const [timeUntilNext, setTimeUntilNext] = useState('');
  const [isAlarmActive, setIsAlarmActive] = useState(false);

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Calculate next prayer time
  useEffect(() => {
    const currentHour = currentTime.getHours();
    const currentMinute = currentTime.getMinutes();
    const currentTimeInMinutes = currentHour * 60 + currentMinute;

    const prayerTimesInMinutes = {
      fajr: convertTimeToMinutes(prayerTimes.fajr),
      dhuhr: convertTimeToMinutes(prayerTimes.dhuhr),
      asr: convertTimeToMinutes(prayerTimes.asr),
      maghrib: convertTimeToMinutes(prayerTimes.maghrib),
      isha: convertTimeToMinutes(prayerTimes.isha)
    };

    const now = new Date();
    const today = now.toDateString();
    
    // Check if it's after Isha (next day Fajr)
    if (currentTimeInMinutes > prayerTimesInMinutes.isha) {
      setNextPrayer('Fajr (Besok)');
      const nextFajr = new Date(today);
      nextFajr.setDate(nextFajr.getDate() + 1);
      nextFajr.setHours(4, parseInt(prayerTimes.fajr.split(':')[1]), 0);
      calculateTimeUntil(nextFajr);
    } else {
      // Find next prayer today
      if (currentTimeInMinutes < prayerTimesInMinutes.fajr) {
        setNextPrayer('Fajr');
        const nextFajr = new Date(today);
        nextFajr.setHours(4, parseInt(prayerTimes.fajr.split(':')[1]), 0);
        calculateTimeUntil(nextFajr);
      } else if (currentTimeInMinutes < prayerTimesInMinutes.dhuhr) {
        setNextPrayer('Dhuhr');
        const nextDhuhr = new Date(today);
        nextDhuhr.setHours(12, parseInt(prayerTimes.dhuhr.split(':')[1]), 0);
        calculateTimeUntil(nextDhuhr);
      } else if (currentTimeInMinutes < prayerTimesInMinutes.asr) {
        setNextPrayer('Asr');
        const nextAsr = new Date(today);
        nextAsr.setHours(15, parseInt(prayerTimes.asr.split(':')[1]), 0);
        calculateTimeUntil(nextAsr);
      } else if (currentTimeInMinutes < prayerTimesInMinutes.maghrib) {
        setNextPrayer('Maghrib');
        const nextMaghrib = new Date(today);
        nextMaghrib.setHours(18, parseInt(prayerTimes.maghrib.split(':')[1]), 0);
        calculateTimeUntil(nextMaghrib);
      } else if (currentTimeInMinutes < prayerTimesInMinutes.isha) {
        setNextPrayer('Isha');
        const nextIsha = new Date(today);
        nextIsha.setHours(19, parseInt(prayerTimes.isha.split(':')[1]), 0);
        calculateTimeUntil(nextIsha);
      } else {
        setNextPrayer('Fajr (Besok)');
        const nextFajr = new Date(today);
        nextFajr.setDate(nextFajr.getDate() + 1);
        nextFajr.setHours(4, parseInt(prayerTimes.fajr.split(':')[1]), 0);
        calculateTimeUntil(nextFajr);
      }
    }
  }, [currentTime, prayerTimes]);

  function convertTimeToMinutes(timeString: string) {
    const [hours, minutes] = timeString.split(':').map(Number);
    return hours * 60 + minutes;
  }

  function calculateTimeUntil(targetTime: Date) {
    const now = new Date();
    const diff = targetTime.getTime() - now.getTime();
    
    if (diff <= 0) {
      setTimeUntilNext('Waktu Sholat');
      return;
    }

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    setTimeUntilNext(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
  }

  function formatCurrentTime() {
    return currentTime.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  }

  function getPrayerStatus(prayerTime: string) {
    const currentMinutes = currentTime.getHours() * 60 + currentTime.getMinutes();
    const prayerMinutes = convertTimeToMinutes(prayerTime);
    
    if (currentMinutes >= prayerMinutes && currentMinutes < prayerMinutes + 10) {
      return 'active';
    } else if (currentMinutes < prayerMinutes) {
      return 'upcoming';
    } else {
      return 'completed';
    }
  }

  const features = [
    {
      title: 'Amalan Harian',
      description: 'Laksanakan shalat, puasa, dan sedekah dengan panduan yang jelas dan terjadwal. Dapatkan pengingat spiritual setiap hari.',
      icon: '📿',
      gradient: 'bg-gradient-to-r from-blue-500 to-blue-600',
      href: '/amalan-harian'
    },
    {
      title: 'Dzikir & Doa',
      description: 'Kumpulan dzikir dan doa harian yang dapat Anda baca setiap saat. Temukan ketenangan dalam setiap kalimat.',
      icon: '🤲',
      gradient: 'bg-gradient-to-r from-purple-500 to-pink-600',
      href: '/dzikir-doa'
    },
    {
      title: 'Panduan Ibadah',
      description: 'Panduan lengkap tentang tata cara ibadah dan amalan sunnah. Pelajari dengan mudah dan praktis.',
      icon: '📖',
      gradient: 'bg-gradient-to-r from-green-500 to-teal-600',
      href: '/panduan-ibadah'
    },
    {
      title: 'Amalan Sunnah',
      description: 'Amalan-amalan sunnah yang dianjurkan Rasulullah SAW untuk meningkatkan kualitas ibadah dan mendekatkan diri kepada Allah.',
      icon: '🌟',
      gradient: 'bg-gradient-to-r from-yellow-500 to-orange-600',
      href: '/amalan-sunnah'
    }
  ];

  const stats = [
    { label: 'Pengguna Aktif', value: '10.000+', icon: '👥', color: 'bg-gradient-to-r from-blue-500 to-blue-600' },
    { label: 'Dzikir Harian', value: '50+', icon: '📿', color: 'bg-gradient-to-r from-purple-500 to-pink-600' },
    { label: 'Panduan Ibadah', value: '25+', icon: '📖', color: 'bg-gradient-to-r from-green-500 to-teal-600' },
    { label: 'Ulasan Positif', value: '4.8/5', icon: '⭐', color: 'bg-gradient-to-r from-yellow-400 to-orange-500' }
  ];

  const testimonials = [
    {
      quote: "Aplikasi ini benar-benar mengubah hidup spiritual saya. Setiap hari saya merasa lebih dekat dengan Allah.",
      author: "Ahmad Fauzi",
      role: "Pengguna Sejak 2023"
    },
    {
      quote: "Dzikir harian dan panduan ibadahnya sangat membantu. Tampilannya juga sangat menenangkan.",
      author: "Siti Nurhaliza",
      role: "Ibu Rumah Tangga"
    },
    {
      quote: "Fitur pengingat shalat dan jadwal harian sangat membantu saya yang sibuk bekerja.",
      author: "Budi Santoso",
      role: "Profesional Muda"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />
      
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
          Amalan
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
            Muslim
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto">
          Aplikasi amalan harian muslim yang membantu Anda menjalankan ibadah dan dzikir sehari-hari dengan mudah, teratur, dan penuh keberkahan. Jadikan setiap hari Anda lebih bermakna.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="/amalan-harian" 
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 inline-block"
          >
            Mulai Sekarang
          </a>
          <a 
            href="/tentang" 
            className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-4 rounded-full font-bold text-lg hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-500 dark:hover:text-blue-400 transition-all duration-300 inline-block"
          >
            Pelajari Lebih
          </a>
        </div>
      </section>
      
      {/* Prayer Times Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-br from-white/80 to-white/60 dark:from-gray-800/80 dark:to-gray-900/60 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/60 dark:border-gray-700/60 mb-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Waktu Sholat Hari Ini</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">{currentTime.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          
          {/* Current Time Display */}
          <div className="bg-gradient-to-r from-blue-500 via-purple-600 to-pink-600 rounded-2xl p-8 text-center text-white mb-8 shadow-xl">
            <div className="text-5xl font-bold mb-3">
              <span suppressHydrationWarning>
                {formatCurrentTime()}
              </span>
            </div>
            <div className="text-xl opacity-90 font-medium">Waktu Saat Ini</div>
          </div>

          {/* Next Prayer */}
          <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl p-8 text-center text-white mb-8 shadow-xl">
            <h3 className="text-2xl font-bold mb-4">Sholat Berikutnya</h3>
            <div className="text-4xl font-bold mb-4">{nextPrayer}</div>
            <div className="text-3xl font-mono font-bold mb-6">{timeUntilNext}</div>
            {timeUntilNext === 'Waktu Sholat' && (
              <div className="mt-6 animate-pulse">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-8 py-4 rounded-full font-bold text-2xl shadow-2xl">
                  ⏰ WAKTU SHOLAT!
                </span>
              </div>
            )}
          </div>

          {/* Prayer Times Grid */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { name: 'Subuh', time: prayerTimes.fajr, icon: '🌅' },
              { name: 'Dzuhur', time: prayerTimes.dhuhr, icon: '☀️' },
              { name: 'Ashar', time: prayerTimes.asr, icon: '🌆' },
              { name: 'Maghrib', time: prayerTimes.maghrib, icon: '🌇' },
              { name: 'Isya', time: prayerTimes.isha, icon: '🌙' }
            ].map((prayer, index) => {
              const status = getPrayerStatus(prayer.time);
              return (
                <div 
                  key={index} 
                  className={`relative group bg-gradient-to-br from-white/80 to-white/60 dark:from-gray-800/80 dark:to-gray-900/60 backdrop-blur-sm rounded-2xl p-6 text-center border-2 transition-all duration-500 transform hover:-translate-y-2 ${
                    status === 'active' 
                      ? 'border-yellow-400 dark:border-yellow-500 shadow-xl animate-pulse' 
                      : status === 'upcoming' 
                        ? 'border-gray-200 dark:border-gray-600 hover:shadow-xl' 
                        : 'border-green-200 dark:border-green-700 opacity-70'
                  }`}
                >
                  {/* Decorative corner accents */}
                  <div className="absolute top-0 left-0 w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-br-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-tl from-green-100 to-yellow-100 dark:from-green-900/30 dark:to-yellow-900/30 rounded-tl-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-300"></div>
                  
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{prayer.icon}</div>
                  <div className="font-bold text-xl text-gray-900 dark:text-white mb-3">{prayer.name}</div>
                  <div className={`text-2xl font-mono font-bold ${
                    status === 'active' ? 'text-yellow-600 dark:text-yellow-300' :
                    status === 'upcoming' ? 'text-gray-700 dark:text-gray-300' :
                    'text-green-600 dark:text-green-300'
                  }`}>
                    {prayer.time}
                  </div>
                  <div className={`text-sm mt-3 font-medium ${
                    status === 'active' ? 'text-yellow-700 dark:text-yellow-300' :
                    status === 'upcoming' ? 'text-gray-500 dark:text-gray-400' :
                    'text-green-700 dark:text-green-300'
                  }`}>
                    {status === 'active' ? 'Sedang Berlangsung' : 
                     status === 'upcoming' ? 'Akan Datang' : 'Selesai'}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Alarm Settings */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-600">
            <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Pengaturan Alarm</h4>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center space-x-4">
                <input
                  type="checkbox"
                  checked={isAlarmActive}
                  onChange={(e) => setIsAlarmActive(e.target.checked)}
                  className="w-6 h-6 text-blue-600 bg-gray-100 border-gray-300 rounded-full focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600 cursor-pointer"
                />
                <span className="text-lg font-medium text-gray-700 dark:text-gray-300">Aktifkan Alarm Sholat</span>
              </div>
              <div className="flex space-x-4">
                <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                  Uji Suara
                </button>
                <button className="bg-gradient-to-r from-gray-500 to-gray-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                  Reset Alarm
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Fitur Unggulan Kami
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Temukan fitur-fitur yang dirancang khusus untuk membantu perjalanan spiritual Anda
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Membantu Ribuan Umat
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Bergabunglah dengan komunitas muslim yang semakin bertumbuh
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Testimoni Pengguna
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Dengarkan pengalaman mereka yang telah merasakan manfaat aplikasi ini
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
}
