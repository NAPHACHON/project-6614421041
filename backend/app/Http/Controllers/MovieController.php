<?php

namespace App\Http\Controllers;

use App\Models\Movie;
use App\Models\Seat;
use Illuminate\Http\Request;

class MovieController extends Controller
{
    public function index()
    {
        $movies = Movie::withCount(['seats as total_seats', 'seats as booked_seats' => function ($q) {
            $q->where('is_booked', true);
        }])->get();

        return response()->json($movies);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'poster_url' => 'nullable|string|max:500',
        ]);

        $movie = Movie::create($request->only('title', 'poster_url'));

        // Auto-create 20 seats (A1 - A20)
        for ($i = 1; $i <= 20; $i++) {
            Seat::create([
                'movie_id' => $movie->id,
                'seat_label' => 'A' . $i,
            ]);
        }

        return response()->json($movie->load('seats'), 201);
    }

    public function show(Movie $movie)
    {
        return response()->json($movie->load('seats'));
    }

    public function update(Request $request, Movie $movie)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'poster_url' => 'nullable|string|max:500',
        ]);

        $movie->update($request->only('title', 'poster_url'));

        return response()->json($movie);
    }

    public function destroy(Movie $movie)
    {
        $movie->delete();

        return response()->json(['message' => 'Movie deleted successfully']);
    }
}
