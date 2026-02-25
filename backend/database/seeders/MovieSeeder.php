<?php

namespace Database\Seeders;

use App\Models\Movie;
use App\Models\Seat;
use Illuminate\Database\Seeder;

class MovieSeeder extends Seeder
{
    public function run(): void
    {
        $movie = Movie::create([
            'title' => 'Avengers: Endgame',
            'poster_url' => 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9SlMiVnTEE.jpg',
        ]);

        for ($i = 1; $i <= 20; $i++) {
            Seat::create([
                'movie_id' => $movie->id,
                'seat_label' => 'A' . $i,
                'is_booked' => false,
            ]);
        }
    }
}
