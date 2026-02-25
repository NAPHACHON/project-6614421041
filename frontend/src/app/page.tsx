'use client';

import { useEffect, useState } from 'react';
import { fetchMovies } from '@/lib/api';
import Link from 'next/link';

interface Movie {
  id: number;
  title: string;
  poster_url: string;
  seats: { id: number; is_booked: boolean }[];
}

export default function HomePage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovies()
      .then(setMovies)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-500">กำลังโหลดข้อมูล...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-3">🎬 เลือกหนังที่ต้องการจอง</h1>
        <p className="text-neutral-400">คลิกที่หนังเพื่อเลือกที่นั่ง</p>
      </div>

      {movies.length === 0 ? (
        <div className="text-center py-20 glass">
          <p className="text-2xl mb-2">🎥</p>
          <p className="text-neutral-500">ยังไม่มีหนังในระบบ</p>
          <Link href="/admin" className="inline-block mt-4 bg-rose-500 px-6 py-2 rounded-lg font-bold hover:bg-rose-600 transition-all">
            เพิ่มหนังเรื่องแรก
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.map((movie) => {
            const totalSeats = movie.seats?.length || 0;
            const bookedSeats = movie.seats?.filter((s) => s.is_booked).length || 0;
            const availableSeats = totalSeats - bookedSeats;

            return (
              <Link key={movie.id} href={`/movies/${movie.id}`} className="movie-card glass overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img
                    src={movie.poster_url || '/placeholder.png'}
                    alt={movie.title}
                    className="w-full aspect-[2/3] object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className={`inline-block text-xs font-bold px-2 py-1 rounded-full ${availableSeats > 0 ? 'bg-emerald-500/80 text-white' : 'bg-rose-500/80 text-white'}`}>
                      {availableSeats > 0 ? `ว่าง ${availableSeats} ที่นั่ง` : 'เต็ม'}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-sm truncate">{movie.title}</h3>
                  <p className="text-xs text-neutral-500 mt-1">{bookedSeats}/{totalSeats} ที่นั่งถูกจอง</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
