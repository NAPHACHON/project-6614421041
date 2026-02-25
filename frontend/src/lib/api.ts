const API_URL = 'http://localhost:8000/api';

export async function fetchMovies() {
  const res = await fetch(`${API_URL}/movies`);
  if (!res.ok) throw new Error('ไม่สามารถโหลดรายการหนังได้');
  return res.json();
}

export async function fetchMovie(id: string) {
  const res = await fetch(`${API_URL}/movies/${id}`);
  if (!res.ok) throw new Error('ไม่พบหนังเรื่องนี้');
  return res.json();
}

export async function fetchSeats(movieId: string) {
  const res = await fetch(`${API_URL}/movies/${movieId}/seats`);
  if (!res.ok) throw new Error('ไม่สามารถโหลดที่นั่งได้');
  return res.json();
}

export async function bookSeat(movieId: string, seatId: string, bookedBy: string) {
  const res = await fetch(`${API_URL}/movies/${movieId}/seats/${seatId}/book`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({ booked_by: bookedBy }),
  });
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message || 'จองที่นั่งไม่สำเร็จ');
  }
  return res.json();
}

export async function cancelBooking(movieId: string, seatId: string) {
  const res = await fetch(`${API_URL}/movies/${movieId}/seats/${seatId}/cancel`, {
    method: 'POST',
    headers: { 'Accept': 'application/json' },
  });
  if (!res.ok) throw new Error('ยกเลิกการจองไม่สำเร็จ');
  return res.json();
}

export async function createMovie(title: string, posterUrl: string) {
  const res = await fetch(`${API_URL}/movies`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({ title, poster_url: posterUrl }),
  });
  if (!res.ok) throw new Error('เพิ่มหนังไม่สำเร็จ');
  return res.json();
}

export async function updateMovie(id: number, title: string, posterUrl: string) {
  const res = await fetch(`${API_URL}/movies/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({ title, poster_url: posterUrl }),
  });
  if (!res.ok) throw new Error('แก้ไขหนังไม่สำเร็จ');
  return res.json();
}

export async function deleteMovie(id: number) {
  const res = await fetch(`${API_URL}/movies/${id}`, {
    method: 'DELETE',
    headers: { 'Accept': 'application/json' },
  });
  if (!res.ok) throw new Error('ลบหนังไม่สำเร็จ');
  return res.json();
}
