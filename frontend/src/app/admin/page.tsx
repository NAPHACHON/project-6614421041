'use client';

import { useEffect, useState } from 'react';
import { fetchMovies, createMovie, deleteMovie, updateMovie } from '@/lib/api';

interface Movie {
    id: number;
    title: string;
    poster_url: string;
    seats: { id: number; is_booked: boolean }[];
}

export default function AdminPage() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [title, setTitle] = useState('');
    const [posterUrl, setPosterUrl] = useState('');
    const [editingId, setEditingId] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadMovies();
    }, []);

    const loadMovies = async () => {
        setLoading(true);
        try {
            const data = await fetchMovies();
            setMovies(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingId) {
                await updateMovie(editingId, title, posterUrl);
                setEditingId(null);
            } else {
                await createMovie(title, posterUrl);
            }
            setTitle('');
            setPosterUrl('');
            loadMovies();
        } catch (err) {
            alert('ดำเนินการไม่สำเร็จ');
        }
    };

    const handleEdit = (movie: Movie) => {
        setEditingId(movie.id);
        setTitle(movie.title);
        setPosterUrl(movie.poster_url);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id: number) => {
        if (!confirm('ลบหนังเรื่องนี้และที่นั่งทั้งหมด?')) return;
        try {
            await deleteMovie(id);
            loadMovies();
        } catch (err) {
            alert('ลบไม่สำเร็จ');
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">🎬 จัดการหนัง</h1>

            <div className="glass p-8 mb-12">
                <h2 className="text-xl font-bold mb-6">{editingId ? '✏️ แก้ไขหนัง' : '➕ เพิ่มหนังใหม่'}</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label className="block text-sm text-neutral-400 mb-1">ชื่อหนัง</label>
                        <input
                            type="text"
                            required
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none focus:border-rose-500"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="เช่น Avengers: Endgame"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-neutral-400 mb-1">URL รูปโปสเตอร์</label>
                        <input
                            type="url"
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none focus:border-rose-500"
                            value={posterUrl}
                            onChange={(e) => setPosterUrl(e.target.value)}
                            placeholder="https://image.tmdb.org/..."
                        />
                    </div>
                    <div className="flex gap-2 pt-2">
                        <button
                            type="submit"
                            className="flex-grow bg-rose-500 hover:bg-rose-600 py-3 rounded-lg font-bold transition-all"
                        >
                            {editingId ? 'บันทึกการแก้ไข' : 'เพิ่มหนัง'}
                        </button>
                        {editingId && (
                            <button
                                type="button"
                                onClick={() => { setEditingId(null); setTitle(''); setPosterUrl(''); }}
                                className="glass px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-all"
                            >
                                ยกเลิก
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div className="glass overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-white/5 border-b border-white/10">
                        <tr>
                            <th className="px-6 py-4">หนัง</th>
                            <th className="px-6 py-4">ที่นั่งทั้งหมด</th>
                            <th className="px-6 py-4">จองแล้ว</th>
                            <th className="px-6 py-4 text-right">จัดการ</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {movies.map((movie) => {
                            const totalSeats = movie.seats?.length || 0;
                            const bookedSeats = movie.seats?.filter((s) => s.is_booked).length || 0;
                            return (
                                <tr key={movie.id} className="hover:bg-white/[0.02] transition-colors">
                                    <td className="px-6 py-4 font-medium">{movie.title}</td>
                                    <td className="px-6 py-4 text-neutral-400">{totalSeats}</td>
                                    <td className="px-6 py-4">
                                        <span className={bookedSeats > 0 ? "text-rose-500 font-bold" : "text-neutral-500"}>
                                            {bookedSeats}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right flex justify-end gap-3">
                                        <button
                                            onClick={() => handleEdit(movie)}
                                            className="text-amber-400 hover:text-amber-300 transition-colors"
                                        >
                                            แก้ไข
                                        </button>
                                        <button
                                            onClick={() => handleDelete(movie.id)}
                                            className="text-rose-500 hover:text-rose-400 transition-colors"
                                        >
                                            ลบ
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                        {!loading && movies.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-6 py-12 text-center text-neutral-500 italic">ยังไม่มีหนังในระบบ</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
