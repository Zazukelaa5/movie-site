export interface Movie {
    id: number;
    title: string;
    overview: string;
    releaseDate: string;
    posterPath: string;
    rating: number;
}

export interface ApiResponse<T> {
    results: T[];
    totalResults: number;
    page: number;
    totalPages: number;
}

export interface SearchParams {
    query: string;
    page?: number;
}

export interface MovieDetails extends Movie {
    genres: string[];
    runtime: number;
    homepage: string;
}