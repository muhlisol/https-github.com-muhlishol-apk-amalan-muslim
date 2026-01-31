'use client';

import { useState, useEffect, useRef } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function SholatReminder() {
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
  const [isAlarmActive, setIsAlarmActive] = useState(true); // Default aktif
  const [isAlarmRinging, setIsAlarmRinging] = useState(false);
  const [currentAlarmPrayer, setCurrentAlarmPrayer] = useState('');
  const [alarmVolume, setAlarmVolume] = useState(0.7);
  const [alarmDuration, setAlarmDuration] = useState(30); // detik
  const [snoozeTime, setSnoozeTime] = useState(5); // menit
  
  // Audio references
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const alarmIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const snoozeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Inisialisasi audio dan minta izin notifikasi
  useEffect(() => {
    // Membuat audio element untuk adzan
    const audio = new Audio();
    audio.loop = true;
    audio.volume = alarmVolume;
    audioRef.current = audio;
    
    // Minta izin notifikasi
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (alarmIntervalRef.current) {
        clearInterval(alarmIntervalRef.current);
      }
      if (snoozeTimeoutRef.current) {
        clearTimeout(snoozeTimeoutRef.current);
      }
    };
  }, []);

  // Update volume when changed
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = alarmVolume;
    }
  }, [alarmVolume]);

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Check for prayer time and trigger alarm
  useEffect(() => {
    if (!isAlarmActive) return;

    const currentHour = currentTime.getHours();
    const currentMinute = currentTime.getMinutes();
    const currentSecond = currentTime.getSeconds();
    const currentTimeInSeconds = currentHour * 3600 + currentMinute * 60 + currentSecond;

    const prayerTimesInSeconds = {
      fajr: convertTimeToSeconds(prayerTimes.fajr),
      dhuhr: convertTimeToSeconds(prayerTimes.dhuhr),
      asr: convertTimeToSeconds(prayerTimes.asr),
      maghrib: convertTimeToSeconds(prayerTimes.maghrib),
      isha: convertTimeToSeconds(prayerTimes.isha)
    };

    // Check if current time matches any prayer time (within 1 second accuracy)
    const now = new Date();
    const today = now.toDateString();
    
    // Check each prayer time
    Object.entries(prayerTimesInSeconds).forEach(([prayerKey, prayerTime]) => {
      if (currentTimeInSeconds === prayerTime) {
        triggerAlarm(prayerKey);
      }
    });

    // Check if it's after Isha (next day Fajr)
    if (currentTimeInSeconds > prayerTimesInSeconds.isha) {
      setNextPrayer('Fajr (Besok)');
      const nextFajr = new Date(today);
      nextFajr.setDate(nextFajr.getDate() + 1);
      nextFajr.setHours(4, parseInt(prayerTimes.fajr.split(':')[1]), 0);
      calculateTimeUntil(nextFajr);
    } else {
      // Find next prayer today
      if (currentTimeInSeconds < prayerTimesInSeconds.fajr) {
        setNextPrayer('Fajr');
        const nextFajr = new Date(today);
        nextFajr.setHours(4, parseInt(prayerTimes.fajr.split(':')[1]), 0);
        calculateTimeUntil(nextFajr);
      } else if (currentTimeInSeconds < prayerTimesInSeconds.dhuhr) {
        setNextPrayer('Dhuhr');
        const nextDhuhr = new Date(today);
        nextDhuhr.setHours(12, parseInt(prayerTimes.dhuhr.split(':')[1]), 0);
        calculateTimeUntil(nextDhuhr);
      } else if (currentTimeInSeconds < prayerTimesInSeconds.asr) {
        setNextPrayer('Asr');
        const nextAsr = new Date(today);
        nextAsr.setHours(15, parseInt(prayerTimes.asr.split(':')[1]), 0);
        calculateTimeUntil(nextAsr);
      } else if (currentTimeInSeconds < prayerTimesInSeconds.maghrib) {
        setNextPrayer('Maghrib');
        const nextMaghrib = new Date(today);
        nextMaghrib.setHours(18, parseInt(prayerTimes.maghrib.split(':')[1]), 0);
        calculateTimeUntil(nextMaghrib);
      } else if (currentTimeInSeconds < prayerTimesInSeconds.isha) {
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
  }, [currentTime, prayerTimes, isAlarmActive]);

  function convertTimeToMinutes(timeString: string) {
    const [hours, minutes] = timeString.split(':').map(Number);
    return hours * 60 + minutes;
  }

  function convertTimeToSeconds(timeString: string) {
    const [hours, minutes] = timeString.split(':').map(Number);
    return hours * 3600 + minutes * 60;
  }

  function triggerAlarm(prayerKey: string) {
    if (!isAlarmActive || isAlarmRinging) return;

    setIsAlarmRinging(true);
    setCurrentAlarmPrayer(prayerKey);
    
    // Play adzan sound
    playAdzanSound(prayerKey);
    
    // Set alarm duration timeout
    setTimeout(() => {
      stopAlarm();
    }, alarmDuration * 1000);
  }

  function playAdzanSound(prayerKey: string) {
    if (!audioRef.current) return;

    // Create a simple adzan sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // Adzan melody pattern
    const notes = [
      { freq: 523.25, duration: 0.5 }, // C5
      { freq: 659.25, duration: 0.5 }, // E5
      { freq: 783.99, duration: 0.5 }, // G5
      { freq: 1046.50, duration: 1.0 }, // C6
      { freq: 783.99, duration: 0.5 }, // G5
      { freq: 659.25, duration: 0.5 }, // E5
      { freq: 523.25, duration: 1.0 }  // C5
    ];

    let startTime = audioContext.currentTime;
    
    notes.forEach((note, index) => {
      oscillator.frequency.setValueAtTime(note.freq, startTime + index * 0.6);
      gainNode.gain.setValueAtTime(0.3, startTime + index * 0.6);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + index * 0.6 + note.duration);
    });

    oscillator.start();
    oscillator.stop(startTime + notes.length * 0.6 + 1);

    // Also play a system notification sound
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(`Waktu ${getPrayerName(prayerKey)}!`, {
        body: 'Sudah waktunya sholat!',
        icon: '/favicon.ico'
      });
    }
  }

  function getPrayerName(prayerKey: string): string {
    const names: { [key: string]: string } = {
      fajr: 'Subuh',
      dhuhr: 'Dzuhur',
      asr: 'Ashar',
      maghrib: 'Maghrib',
      isha: 'Isya'
    };
    return names[prayerKey] || prayerKey;
  }

  function stopAlarm() {
    setIsAlarmRinging(false);
    setCurrentAlarmPrayer('');
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }

  function snoozeAlarm() {
    stopAlarm();
    snoozeTimeoutRef.current = setTimeout(() => {
      if (isAlarmActive) {
        // Trigger a gentle reminder after snooze
        playGentleReminder();
      }
    }, snoozeTime * 60 * 1000);
  }

  function playGentleReminder() {
    if (!audioRef.current) return;
    
    // Play a gentle reminder sound
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 1);
  }

  function playTestSound() {
    // Create a test sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // Test sound pattern - ascending melody
    const testNotes = [
      { freq: 440, duration: 0.3 },   // A4
      { freq: 554.37, duration: 0.3 }, // C#5
      { freq: 659.25, duration: 0.3 }, // E5
      { freq: 880, duration: 0.5 }     // A5
    ];

    let startTime = audioContext.currentTime;
    
    testNotes.forEach((note, index) => {
      oscillator.frequency.setValueAtTime(note.freq, startTime + index * 0.4);
      gainNode.gain.setValueAtTime(0.3, startTime + index * 0.4);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + index * 0.4 + note.duration);
    });

    oscillator.start();
    oscillator.stop(startTime + testNotes.length * 0.4 + 0.5);

    // Show visual feedback
    alert('🔊 Nada dering sedang diputar... (3 detik)');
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Pengingat Sholat
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Jadwal sholat 5 waktu dan pengingat waktu sholat
          </p>
        </div>

        {/* Current Time Display */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50 mb-8 text-center">
          <div className="text-6xl font-bold text-gray-900 dark:text-white mb-2">
            {formatCurrentTime()}
          </div>
          <div className="text-gray-600 dark:text-gray-300">
            {currentTime.toLocaleDateString('id-ID', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>

        {/* Next Prayer */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center text-white mb-8">
          <h2 className="text-2xl font-bold mb-4">Sholat Berikutnya</h2>
          <div className="text-5xl font-bold mb-2">{nextPrayer}</div>
          <div className="text-4xl font-mono">{timeUntilNext}</div>
          {timeUntilNext === 'Waktu Sholat' && (
            <div className="mt-4 animate-pulse">
              <span className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-full font-bold">
                ⏰ WAKTU SHOLAT!
              </span>
            </div>
          )}
        </div>

        {/* Prayer Times */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">Jadwal Sholat</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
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
                  className={`p-6 rounded-xl text-center border-2 transition-all duration-300 ${
                    status === 'active' 
                      ? 'bg-yellow-100 dark:bg-yellow-900 border-yellow-400 dark:border-yellow-500 shadow-lg animate-pulse' 
                      : status === 'upcoming' 
                        ? 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:shadow-md' 
                        : 'bg-green-50 dark:bg-green-900 border-green-200 dark:border-green-700 opacity-50'
                  }`}
                >
                  <div className="text-3xl mb-2">{prayer.icon}</div>
                  <div className="font-bold text-gray-900 dark:text-white text-lg">{prayer.name}</div>
                  <div className={`text-2xl font-mono font-bold ${
                    status === 'active' ? 'text-yellow-600 dark:text-yellow-300' :
                    status === 'upcoming' ? 'text-gray-600 dark:text-gray-300' :
                    'text-green-600 dark:text-green-300'
                  }`}>
                    {prayer.time}
                  </div>
                  <div className={`text-xs mt-2 font-medium ${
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
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Pengaturan Alarm</h3>
            <div className="space-y-6">
              {/* Main Alarm Toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={isAlarmActive}
                      onChange={(e) => setIsAlarmActive(e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">Aktifkan Alarm Sholat</span>
                  </label>
                </div>
              <div className="flex space-x-4">
                <button 
                  onClick={() => {
                    // Play test sound for 3 seconds
                    playTestSound();
                  }}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300"
                >
                  Uji Suara
                </button>
                <button 
                  onClick={stopAlarm}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300"
                >
                  Reset Alarm
                </button>
              </div>
              </div>

              {/* Volume Control */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Volume Alarm: {Math.round(alarmVolume * 100)}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={alarmVolume}
                  onChange={(e) => setAlarmVolume(parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              {/* Duration Control */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Durasi Alarm: {alarmDuration} detik
                </label>
                <input
                  type="range"
                  min="10"
                  max="120"
                  step="5"
                  value={alarmDuration}
                  onChange={(e) => setAlarmDuration(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              {/* Snooze Control */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Waktu Tunda: {snoozeTime} menit
                </label>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={snoozeTime}
                  onChange={(e) => setSnoozeTime(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Alarm Active Overlay */}
        {isAlarmRinging && (
          <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center shadow-2xl max-w-md w-full animate-pulse">
              <div className="text-6xl mb-4">⏰</div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Waktu {getPrayerName(currentAlarmPrayer)}!
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Saatnya melaksanakan sholat. Jangan ditunda lagi!
              </p>
              <div className="space-y-3">
                <button
                  onClick={stopAlarm}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                >
                  Selesaikan Alarm
                </button>
                <button
                  onClick={snoozeAlarm}
                  className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-3 px-4 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                >
                  Tunda {snoozeTime} Menit
                </button>
                <button
                  onClick={() => {
                    stopAlarm();
                    // Redirect to dzikir page or prayer guide
                    window.location.href = '/dzikir-doa';
                  }}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                >
                  Baca Doa Sholat
                </button>
              </div>
              <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                Alarm akan berhenti otomatis dalam {alarmDuration} detik
              </div>
            </div>
          </div>
        )}

        {/* Prayer Information */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 dark:border-gray-700/50">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Keutamaan Sholat</h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li>• Sholat adalah tiang agama</li>
              <li>• Sholat pertama kali yang akan dihisab</li>
              <li>• Sholat mencegah perbuatan keji dan mungkar</li>
              <li>• Sholat menghapus dosa-dosa kecil</li>
            </ul>
          </div>
          
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 dark:border-gray-700/50">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Tips Konsisten</h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li>• Tidur cukup untuk sholat Subuh</li>
              <li>• Gunakan alarm khusus sholat</li>
              <li>• Sholat berjamaah di masjid</li>
              <li>• Perbanyak doa agar diberi kemudahan</li>
            </ul>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}