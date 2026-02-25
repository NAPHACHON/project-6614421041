<?php

namespace App\Http\Controllers;

use App\Models\Movie;
use App\Models\Seat;
use Illuminate\Http\Request;

class SeatController extends Controller
{
    public function index(Movie $movie)
    {
        return response()->json($movie->seats()->orderBy('seat_label')->get());
    }

    public function book(Request $request, Movie $movie, Seat $seat)
    {
        if ($seat->movie_id !== $movie->id) {
            return response()->json(['message' => 'Seat does not belong to this movie'], 400);
        }

        if ($seat->is_booked) {
            return response()->json(['message' => 'Seat is already booked'], 409);
        }

        $request->validate([
            'booked_by' => 'required|string|max:255',
        ]);

        $seat->update([
            'is_booked' => true,
            'booked_by' => $request->booked_by,
        ]);

        return response()->json($seat);
    }

    public function cancel(Movie $movie, Seat $seat)
    {
        if ($seat->movie_id !== $movie->id) {
            return response()->json(['message' => 'Seat does not belong to this movie'], 400);
        }

        if (!$seat->is_booked) {
            return response()->json(['message' => 'Seat is not booked'], 409);
        }

        $seat->update([
            'is_booked' => false,
            'booked_by' => null,
        ]);

        return response()->json($seat);
    }
}
