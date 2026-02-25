'use client';

import { useEffect, useState, use } from 'react';
import { fetchMovie, fetchSeats, bookSeat, cancelBooking } from '@/lib/api';

interface Seat {
    id: number;
    seat_label: string;
    is_booked: boolean;
    booked_by: string | null;
}

interface Movie {
    id: number;
    title: string;
    poster_url: string;
}

export default function MoviePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [movie, setMovie] = useState<Movie | null>(null);
    const [seats, setSeats] = useState<Seat[]>([]);
    const [loading, setLoading] = useState(true);
    const [bookingName, setBookingName] = useState('');
    const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null);

    useEffect(() => {
        Promise.all([fetchMovie(id), fetchSeats(id)])
            .then(([movieData, seatsData]) => {
                setMovie(movieData);
                setSeats(seatsData);
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [id]);

    const handleBook = async () => {
        if (!selectedSeat || !bookingName.trim()) return;

        try {
            await bookSeat(id, selectedSeat.id.toString(), bookingName);
            const updatedSeats = await fetchSeats(id);
            setSeats(updatedSeats);
            setSelectedSeat(null);
            setBookingName('');
            alert('จองที่นั่งสำเร็จ!');
        } catch (err: any) {
            alert(err.message);
        }
    };

    const handleCancel = async (seat: Seat) => {
        if (!confirm(`ยกเลิกการจองที่นั่ง ${seat.seat_label} ของ ${seat.booked_by}?`)) return;

        try {
            await cancelBooking(id, seat.id.toString());
            const updatedSeats = await fetchSeats(id);
            setSeats(updatedSeats);
            alert('ยกเลิกการจองสำเร็จ!');
        } catch (err: any) {
            alert(err.message);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center py-32">
            <div className="w-12 h-12 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );
    if (!movie) return <div className="text-center py-20 text-neutral-500">ไม่พบหนังเรื่องนี้</div>;

    return (
        <div className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-1/3">
                <div className="movie-card glass overflow-hidden sticky top-24">
                    <img src={movie.poster_url} alt={movie.title} className="w-full aspect-[2/3] object-cover" />
                    <div className="p-6">
                        <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>
                        <div className="flex flex-wrap gap-2 text-xs">
                            <span className="glass px-3 py-1 text-rose-500 font-bold border-rose-500/10 uppercase">🟥 ว่าง</span>
                            <span className="glass px-3 py-1 text-neutral-500 font-bold border-white/5 uppercase">⬛ จองแล้ว</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="lg:w-2/3">
                <div className="glass p-8 relative">
                    <div className="w-full h-2 bg-rose-500/20 rounded-full mb-16 shadow-[0_-10px_30px_rgba(225,29,72,0.3)]"></div>
                    <p className="text-center text-xs text-neutral-500 -mt-12 mb-16 uppercase tracking-[0.5em]">จอภาพ</p>

                    <div className="grid grid-cols-4 md:grid-cols-5 gap-4">
                        {seats.map((seat) => (
                            <button
                                key={seat.id}
                                onClick={() => {
                                    if (seat.is_booked) {
                                        handleCancel(seat);
                                    } else {
                                        setSelectedSeat(seat);
                                    }
                                }}
                                className={`
                                    seat w-full aspect-square rounded-lg font-bold flex flex-col items-center justify-center gap-1 relative
                                    ${seat.is_booked
                                        ? 'bg-neutral-800 text-neutral-600 hover:bg-neutral-700 cursor-pointer'
                                        : 'bg-rose-600 text-white shadow-lg shadow-rose-900/20 hover:bg-rose-500'
                                    }
                                    ${selectedSeat?.id === seat.id ? 'ring-4 ring-amber-400 bg-amber-500 scale-110' : ''}
                                    transition-all
                                `}
                            >
                                <span className="text-lg">{seat.seat_label}</span>
                                {seat.is_booked && (
                                    <span className="text-[10px] opacity-60 font-medium truncate max-w-full px-1">
                                        {seat.booked_by}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="mt-12 pt-8 border-t border-white/5 text-center">
                        {selectedSeat ? (
                            <div>
                                <p className="mb-4 text-xl">จองที่นั่ง <span className="font-bold text-rose-500">{selectedSeat.seat_label}</span></p>
                                <div className="flex gap-2 max-w-md mx-auto">
                                    <input
                                        type="text"
                                        placeholder="กรอกชื่อผู้จอง"
                                        className="flex-grow bg-white/5 border border-white/10 rounded-lg px-4 py-2 outline-none focus:border-rose-500 transition-colors"
                                        value={bookingName}
                                        onChange={(e) => setBookingName(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleBook()}
                                    />
                                    <button
                                        onClick={handleBook}
                                        className="bg-rose-500 hover:bg-rose-600 px-8 py-2 rounded-lg font-bold transition-colors"
                                    >
                                        ยืนยัน
                                    </button>
                                    <button
                                        onClick={() => setSelectedSeat(null)}
                                        className="glass px-4 py-2 rounded-lg font-bold hover:bg-white/10 transition-all"
                                    >
                                        ยกเลิก
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <p className="text-neutral-500 italic">คลิกที่นั่งสีแดงเพื่อจอง หรือคลิกที่นั่งสีเทาเพื่อยกเลิก</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
