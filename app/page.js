"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Music, PauseCircle, SkipBack, SkipForward, Gift, Mic } from "lucide-react";

export default function RomanticAnniversaryWebsite() {
  const musicRef = useRef(null);
  const voiceRef = useRef(null);

  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [musicIndex, setMusicIndex] = useState(0);
  const [voiceIndex, setVoiceIndex] = useState(0);
  const [giftOpen, setGiftOpen] = useState(false);
  const [videoIndex, setVideoIndex] = useState(1);
  const [seconds, setSeconds] = useState(0);

  const musics = ["/music/1.mp3", "/music/2.mp3", "/music/3.mp3"];
  const voices = ["/audio/1.mp3", "/audio/2.mp3", "/audio/3.mp3"];
  const photos = Array.from({ length: 28 }, (_, i) => i + 1);
  const videos = Array.from({ length: 17 }, (_, i) => i + 1);

  useEffect(() => {
    setVideoIndex(videos[Math.floor(Math.random() * videos.length)]);

    const start = new Date("2025-05-03T00:00:00").getTime();
    const timer = setInterval(() => {
      setSeconds(Math.floor((Date.now() - start) / 1000));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(seconds / 86400);

  const startExperience = async () => {
    setStarted(true);
    setPlaying(true);
    try { await musicRef.current.play(); } catch {}
  };

  const toggleMusic = async () => {
    if (!playing) await musicRef.current.play(); else musicRef.current.pause();
    setPlaying(!playing);
  };

  const nextMusic = async () => {
    const next = (musicIndex + 1) % musics.length;
    setMusicIndex(next);
    setTimeout(async () => { try { await musicRef.current.play(); } catch {} }, 100);
    setPlaying(true);
  };

  const prevMusic = async () => {
    const prev = (musicIndex - 1 + musics.length) % musics.length;
    setMusicIndex(prev);
    setTimeout(async () => { try { await musicRef.current.play(); } catch {} }, 100);
    setPlaying(true);
  };

  const floatingHearts = Array.from({ length: 20 });

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-rose-50 to-amber-50 text-gray-800 overflow-hidden">

      <audio ref={musicRef} src={musics[musicIndex]} loop />
      <audio ref={voiceRef} src={voices[voiceIndex]} />

      {/* Floating Hearts */}
      {floatingHearts.map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-300"
          initial={{ y: "100vh", x: `${Math.random() * 100}vw`, opacity: 0.2 }}
          animate={{ y: "-10vh", opacity: [0.2, 0.7, 0.2] }}
          transition={{ duration: 8 + Math.random() * 5, repeat: Infinity }}
        >
          <Heart size={20} fill="currentColor" />
        </motion.div>
      ))}

      {/* INTRO */}
      {!started && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white text-center">
          <Heart className="text-rose-500 mb-6" fill="currentColor" size={80} />
          <h1 className="text-5xl font-bold text-rose-600 mb-4">For Kesayangan Ain, Marsya Ulfa ❤️</h1>
          <p className="mb-6">A special memory from Ain, Ini khusus untuk Marsha</p>
          <button onClick={startExperience} className="px-8 py-4 bg-rose-500 text-white rounded-full">Open Our Story</button>
        </div>
      )}

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-5xl md:text-7xl font-bold text-rose-600">Happy Anniversary Sayangkuu, Syee Syee ❤️</h1>
        <p className="mt-4 text-xl italic">Forever Yours, Muhajirin</p>
        <p className="mt-6 text-3xl">Together for {days} days 💖</p>
      </section>

      {/* VIDEO */}
      <section className="max-w-6xl mx-auto px-6 py-16">
  <h2 className="text-4xl text-center mb-10 font-bold text-rose-600">
    Our Videos 🎥
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: 17  }, (_, i) => i + 1).map((n) => (
      <div
        key={n}
        className="rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition duration-500 bg-white"
      >
        <video
          src={`/videos/${n}.mp4`}
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
          className="w-full h-72 object-cover"
        />
      </div>
    ))}
  </div>
</section>
      {/* GALLERY */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-4xl text-center mb-10 font-bold">Our Memories 📸</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {photos.map((n) => (
            <img key={n} src={`/images/${n}.jpeg`} className="w-full h-48 object-cover rounded-2xl shadow-lg hover:scale-105 transition" />
          ))}
        </div>
      </section>

      {/* LETTER */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-10 leading-9 text-lg">
          <h2 className="text-3xl font-bold text-center mb-6">Untuk Syee Syee 💌</h2>

          <p>
            Sayang, sejak marsha hadir di hidup ain, semuanya terasa berbeda. Hari-hariku yang dulu biasa saja,
            sekarang menjadi penuh warna, penuh makna, dan penuh rasa yang tidak bisa ain jelaskan dengan kata-kata sederhana.
          </p>

          <p className="mt-4">
            marsha bukan hanya seseorang yang ain cintai, tapi juga tempat dimana aku merasa paling tenang.
            Bersamamu, ain belajar bahwa cinta itu bukan hanya tentang kata "ain sayang marsha",
            tapi tentang hadir, memahami, dan tetap memilih satu sama lain setiap hari.
          </p>

          <p className="mt-4">
            Terima kasih sudah bertahan sejauh ini bersama ain. Terima kasih untuk semua tawa, semua cerita,
            dan semua kenangan yang kita buat bersama.
          </p>

          <p className="mt-4">
            ain tidak tahu masa depan akan seperti apa, tapi satu hal yang aku tahu pasti:
            ain ingin Marsya tetap ada di dalamnya.
          </p>

          <p className="mt-6 font-semibold text-rose-600">
            Forever Yours, Ain ❤️
          </p>
        </div>
      </section>

      {/* VOICE */}
      <section className="text-center py-16">
        <Mic className="mx-auto mb-4 text-rose-500" />
        <h2 className="text-3xl font-bold mb-4">Pesan kenangan dari Marsha 🎙</h2>
        <div className="flex justify-center gap-4">
          {[0,1,2].map((i)=> (
            <button key={i} onClick={()=>{setVoiceIndex(i); setTimeout(()=>voiceRef.current.play(),100)}} className="px-4 py-2 bg-rose-500 text-white rounded-full">Voice {i+1}</button>
          ))}
        </div>
      </section>

      {/* MUSIC CONTROL */}
      <div className="fixed bottom-5 right-5 bg-white rounded-full shadow-xl px-4 py-3 flex gap-3">
        <button onClick={prevMusic}><SkipBack /></button>
        <button onClick={toggleMusic}>{playing ? <PauseCircle /> : <Music />}</button>
        <button onClick={nextMusic}><SkipForward /></button>
      </div>

      {/* GIFT */}
      <section className="text-center py-20">
        <div onClick={()=>setGiftOpen(true)} className="cursor-pointer">
          <Gift className="mx-auto text-purple-500" size={50} />
          <p className="mt-4 text-xl">
            {giftOpen ? "Makasih sayang udah mau dengan ain, semoga kita kedepannya menjadi lebih baik yaa❤️" : "Tap untuk membuka hadiah 🎁"}
          </p>
        </div>
      </section>

    </div>
  );
}
