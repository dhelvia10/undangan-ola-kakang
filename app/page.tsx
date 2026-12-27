'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  MapPin,
  Clock,
  Heart,
  ExternalLink,
  Volume2,
  VolumeX,
  MailOpen,
  Sparkles,
} from 'lucide-react';

// Tanggal Acara Pernikahan
const WEDDING_DATE = new Date('2027-05-09T08:00:00+07:00').getTime();

// Komponen Animasi Halus (Aman untuk TypeScript & JavaScript)
const FadeIn = ({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function WeddingInvitationApp() {
  const [isOpened, setIsOpened] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // State & Ref untuk Audio Musik Pernikahan
  const [isSoundOn, setIsSoundOn] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Buka Undangan & Otomatis Putar Lagu
  const handleOpenInvitation = () => {
    setIsOpened(true);
    if (audioRef.current) {
      audioRef.current.volume = 0.8;
      audioRef.current
        .play()
        .then(() => {
          setIsSoundOn(true);
          setAudioError(false);
        })
        .catch(() => setIsSoundOn(false));
    }
  };

  // Toggle Putar / Jeda Lagu
  const toggleSound = () => {
    if (!audioRef.current) return;
    if (isSoundOn) {
      audioRef.current.pause();
      setIsSoundOn(false);
    } else {
      audioRef.current.volume = 0.8;
      audioRef.current
        .play()
        .then(() => {
          setIsSoundOn(true);
          setAudioError(false);
        })
        .catch(() => setAudioError(true));
    }
  };

  // Hitung mundur waktu acara
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = WEDDING_DATE - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Data Kisah Cinta (Awal Pertemuan)
  const loveStories = [
    {
      date: '14 Februari 2022',
      title: 'Awal Pertemuan',
      story:
        'Pertama kali bertemu tanpa sengaja di sebuah kedai kopi kecil. Obrolan ringan hari itu ternyata menjadi awal dari cerita panjang kami.',
    },
    {
      date: '10 Agustus 2024',
      title: 'Menjalin Komitmen',
      story:
        'Setelah melewati banyak tawa dan cerita, kami sepakat untuk melangkah bersama dengan tujuan yang sama dan saling menjaga.',
    },
    {
      date: '09 Mei 2027',
      title: 'Menuju Hari Bahagia',
      story:
        'Dengan penuh rasa syukur dan restu kedua orang tua, kami memantapkan niat untuk menyatukan langkah dalam ikatan pernikahan.',
    },
  ];

  // Data Foto Kenangan (Sebelum Prewedding)
  const memoryPhotos = [
    {
      src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      caption: 'Jalan-jalan pertama bersama',
    },
    {
      src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
      caption: 'Momen ulang tahun penuh tawa',
    },
    {
      src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80',
      caption: 'Sore yang tenang menikmati senja',
    },
    {
      src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=800&q=80',
      caption: 'Secangkir kopi di akhir pekan',
    },
    {
      src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
      caption: 'Merayakan langkah kecil bersama',
    },
    {
      src: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=800&q=80',
      caption: 'Menuju lembaran baru hidup kami',
    },
  ];

  // Data Foto Prewedding
  const prewedPhotos = [
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=800&q=80',
  ];

  return (
    <main className="min-h-screen bg-[#0A1628] text-[#F4EFE6] font-sans selection:bg-[#D4AF37]/30 overflow-x-hidden">
      {/* File Audio Lagu (Samakan dengan nama file di folder public) */}
      <audio
        ref={audioRef}
        src="/lagu.mp3"
        loop
        preload="auto"
        onPlay={() => setIsSoundOn(true)}
        onPause={() => setIsSoundOn(false)}
        onError={() => setAudioError(true)}
      />

      {/* COVER / SAMPUL PEMBUKA */}
      <AnimatePresence>
        {!isOpened && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-[#07101E] via-[#0B192C] to-[#07101E] px-6 text-center"
          >
            {/* Bingkai Foto Melengkung (Arch) Emas */}
            <div className="w-44 h-56 sm:w-52 sm:h-64 rounded-t-full overflow-hidden border-2 border-[#D4AF37]/70 p-1.5 mb-6 shadow-[0_0_30px_rgba(212,175,55,0.2)] bg-[#10223D]">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80"
                alt="Kakang & Ola"
                className="w-full h-full object-cover rounded-t-full"
              />
            </div>

            <p className="uppercase tracking-[0.35em] text-[11px] text-[#D4AF37] mb-3">
              The Wedding Of
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#F4EFE6] leading-tight">
              Laura Fenti Fadilah <span className="block italic text-[#D4AF37] text-3xl my-1">&amp;</span> Septiandri Muhammad R.P
            </h1>
            <p className="text-xs text-[#CBD5E1]/80 mt-4 mb-7 max-w-xs leading-relaxed">
              Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Anda ke hari bahagia kami.
            </p>
            <button
              onClick={handleOpenInvitation}
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89228] text-[#0A1628] text-xs font-semibold tracking-widest uppercase hover:brightness-110 transition duration-300 shadow-[0_0_20px_rgba(212,175,55,0.35)] cursor-pointer"
            >
              <MailOpen size={15} />
              Buka Undangan
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tombol Kontrol Musik (Floating Kanan Bawah) */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={toggleSound}
          aria-label="Toggle Music"
          className="flex items-center justify-center w-11 h-11 rounded-full bg-[#10223D]/95 backdrop-blur-md border border-[#D4AF37]/60 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A1628] transition-all duration-300 shadow-lg cursor-pointer"
        >
          {isSoundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
      </div>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center bg-gradient-to-b from-[#07101E] via-[#0B192C] to-[#0A1628]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="w-60 h-72 sm:w-72 sm:h-88 rounded-t-full overflow-hidden border border-[#D4AF37]/60 p-2 bg-[#10223D] shadow-[0_0_35px_rgba(212,175,55,0.18)] mb-10"
        >
          <img
            src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80"
            alt="Hero Wedding"
            className="w-full h-full object-cover rounded-t-full"
          />
        </motion.div>

        <p className="uppercase tracking-[0.35em] text-xs text-[#D4AF37] mb-3">
          Undangan Pernikahan
        </p>
        <h1 className="font-serif text-5xl sm:text-7xl text-[#F4EFE6] tracking-tight leading-tight">
          Kakang <span className="block italic text-[#D4AF37] font-light text-4xl sm:text-5xl my-1">&amp;</span> Ola
        </h1>
        <div className="flex items-center gap-3 mt-6 text-xs sm:text-sm tracking-[0.2em] text-[#CBD5E1] uppercase">
          <span className="w-8 h-[1px] bg-[#D4AF37]" />
          <span>09 . 05 . 2027</span>
          <span className="w-8 h-[1px] bg-[#D4AF37]" />
        </div>
      </section>

      {/* PROFIL MEMPELAI PRIA & WANITA */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center">
        <FadeIn className="mb-14">
          <Sparkles className="w-5 h-5 text-[#D4AF37] mx-auto mb-3" />
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4AF37] mb-2">
            Assalamu&apos;alaikum Wr. Wb.
          </p>
          <p className="text-sm text-[#CBD5E1]/85 max-w-lg mx-auto leading-relaxed">
            Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Pengantin Pria */}
          <FadeIn className="bg-[#0F1F38] border border-[#D4AF37]/30 rounded-3xl p-8 shadow-lg">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
              Mempelai Pria
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#F4EFE6] mb-1">
              Septiandri Muhammad Ramdhani Putra
            </h2>
            <p className="text-xs italic text-[#D4AF37] mb-4">(Kakang)</p>
            <div className="w-12 h-[1px] bg-[#D4AF37]/50 mx-auto my-4" />
            <p className="text-xs text-[#CBD5E1]/80 uppercase tracking-wider mb-1">
              Putra Pertama dari
            </p>
            <p className="text-sm text-[#F4EFE6] font-medium">
              Bapak Andri Faisal Anwar &amp; Ibu Siti Juariah
            </p>
          </FadeIn>

          {/* Pengantin Wanita */}
          <FadeIn
            delay={0.12}
            className="bg-[#0F1F38] border border-[#D4AF37]/30 rounded-3xl p-8 shadow-lg"
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
              Mempelai Wanita
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#F4EFE6] mb-1">
              Laura Fenti Fadilah
            </h2>
            <p className="text-xs italic text-[#D4AF37] mb-4">(Ola)</p>
            <div className="w-12 h-[1px] bg-[#D4AF37]/50 mx-auto my-4" />
            <p className="text-xs text-[#CBD5E1]/80 uppercase tracking-wider mb-1">
              Putri Keenam dari
            </p>
            <p className="text-sm text-[#F4EFE6] font-medium">
              Bapak Pipin Saripin &amp; Ibu Ate Yayah
            </p>
          </FadeIn>
        </div>
      </section>

      {/* COUNTDOWN */}
      <section className="py-16 px-6 max-w-3xl mx-auto text-center">
        <FadeIn>
          <p className="font-serif italic text-lg sm:text-xl text-[#E2E8F0] leading-relaxed mb-10">
            &ldquo;Cinta bukan hanya tentang saling memandang, tetapi tentang memandang ke arah yang sama bersama-sama.&rdquo;
          </p>

          <div className="grid grid-cols-4 gap-3 sm:gap-5">
            {[
              { label: 'Hari', value: timeLeft.days },
              { label: 'Jam', value: timeLeft.hours },
              { label: 'Menit', value: timeLeft.minutes },
              { label: 'Detik', value: timeLeft.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-[#0F1F38] border border-[#D4AF37]/35 rounded-2xl py-4 sm:py-6 px-2 shadow-md"
              >
                <div className="text-2xl sm:text-4xl font-serif text-[#D4AF37]">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="text-[10px] sm:text-xs uppercase tracking-widest text-[#CBD5E1] mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* DETAIL ACARA */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <FadeIn className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4AF37] mb-1">
            Save The Date
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F4EFE6]">
            Rangkaian Acara
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6">
          <FadeIn className="bg-[#0F1F38] border border-[#D4AF37]/35 rounded-3xl p-8 text-center shadow-lg">
            <h3 className="font-serif text-2xl text-[#D4AF37] mb-5">Akad Nikah</h3>
            <div className="space-y-3 text-sm text-[#E2E8F0]">
              <p className="flex items-center justify-center gap-2">
                <Calendar size={15} className="text-[#D4AF37] shrink-0" /> Minggu, 09 Mei 2027
              </p>
              <p className="flex items-center justify-center gap-2">
                <Clock size={15} className="text-[#D4AF37] shrink-0" /> 08.00 WIB s/d Selesai
              </p>
              <p className="flex items-start justify-center gap-2 leading-relaxed">
                <MapPin size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <span>
                  Kp. Cukangkawung, RT.02/RW.06, Desa Sinarjaya, Kec. Tarogong Kaler, Kab. Garut
                </span>
              </p>
            </div>
            <a
              href="https://maps.app.goo.gl/zCTZ4HWNupEuFmeu9?g_st=ic"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89228] text-[#0A1628] text-xs font-semibold tracking-wider uppercase hover:brightness-110 transition"
            >
              Google Maps <ExternalLink size={13} />
            </a>
          </FadeIn>

          <FadeIn
            delay={0.12}
            className="bg-[#0F1F38] border border-[#D4AF37]/35 rounded-3xl p-8 text-center shadow-lg"
          >
            <h3 className="font-serif text-2xl text-[#D4AF37] mb-5">Resepsi</h3>
            <div className="space-y-3 text-sm text-[#E2E8F0]">
              <p className="flex items-center justify-center gap-2">
                <Calendar size={15} className="text-[#D4AF37] shrink-0" /> Minggu, 09 Mei 2027
              </p>
              <p className="flex items-center justify-center gap-2">
                <Clock size={15} className="text-[#D4AF37] shrink-0" /> 11.00 WIB s/d Selesai
              </p>
              <p className="flex items-start justify-center gap-2 leading-relaxed">
                <MapPin size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <span>
                  Kp. Cukangkawung, RT.02/RW.06, Desa Sinarjaya, Kec. Tarogong Kaler, Kab. Garut
                </span>
              </p>
            </div>
            <a
              href="https://maps.app.goo.gl/zCTZ4HWNupEuFmeu9?g_st=ic"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89228] text-[#0A1628] text-xs font-semibold tracking-wider uppercase hover:brightness-110 transition"
            >
              Google Maps <ExternalLink size={13} />
            </a>
          </FadeIn>
        </div>
      </section>

      {/* KISAH CINTA (HARI AWAL PERTEMUAN) */}
      <section className="py-20 px-6 bg-[#07101E]/70 border-y border-[#D4AF37]/20">
        <div className="max-w-4xl mx-auto">
          <FadeIn className="text-center mb-14">
            <Heart className="w-5 h-5 text-[#D4AF37] mx-auto mb-3" />
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4AF37] mb-1">
              Our Story
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F4EFE6]">
              Awal Pertemuan Kami
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {loveStories.map((item, idx) => (
              <FadeIn
                key={idx}
                delay={idx * 0.12}
                className="bg-[#0F1F38] border border-[#D4AF37]/25 rounded-2xl p-6 shadow-md flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] bg-[#0A1628] px-3 py-1 rounded-full border border-[#D4AF37]/30 mb-4">
                    {item.date}
                  </span>
                  <h3 className="font-serif text-xl text-[#F4EFE6] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#CBD5E1]/85 leading-relaxed">
                    {item.story}
                  </p>
                </div>
                <div className="w-8 h-[2px] bg-[#D4AF37]/60 mt-6" />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FOTO KENANGAN */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <FadeIn className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4AF37] mb-1">
            Sweet Memories
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F4EFE6]">
            Foto Kenangan
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {memoryPhotos.map((photo, idx) => (
            <FadeIn
              key={idx}
              delay={idx * 0.1}
              className="bg-[#0F1F38] p-3 pb-5 rounded-2xl border border-[#D4AF37]/30 shadow-md hover:-translate-y-1 transition duration-500"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-64 object-cover hover:scale-105 transition duration-700"
                />
              </div>
              <p className="text-center font-serif italic text-sm text-[#E2E8F0] mt-4">
                {photo.caption}
              </p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* GALERI FOTO PREWEDDING */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <FadeIn className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4AF37] mb-1">
            Gallery
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F4EFE6]">
            Foto Prewedding
          </h2>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {prewedPhotos.map((src, idx) => (
            <FadeIn
              key={idx}
              delay={idx * 0.08}
              className="overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#0F1F38] p-1.5 shadow-md"
            >
              <img
                src={src}
                alt={`Prewedding ${idx + 1}`}
                className="w-full h-64 sm:h-72 object-cover rounded-xl hover:scale-105 transition duration-700"
              />
            </FadeIn>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 px-6 text-center bg-[#060D19] border-t border-[#D4AF37]/25 text-[#F4EFE6]">
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4AF37]">
          Terima Kasih Atas Doa &amp; Restunya
        </p>
        <p className="font-serif text-3xl sm:text-4xl mt-3">
          Kakang <span className="italic text-[#D4AF37]">&amp;</span> Ola
        </p>
      </footer>
    </main>
  );
}