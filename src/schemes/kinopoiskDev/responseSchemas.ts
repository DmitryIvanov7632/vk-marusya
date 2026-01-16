import { z } from "zod";

export const SearchMovieDtoV1_4Schema = z.object({
    id: z.number(),
    name: z.string().nullable(),
    alternativeName: z.string().nullable(),
    enName: z.string().nullable(),
    type: z.string().nullable(),
    year: z.number().nullable(),
    description: z.string().nullable(),
    shortDescription: z.string().nullable(),
    movieLength: z.number().nullable(),
    
    names: z.array(
        z.object({
            name: z.string(),
            language: z.string().nullable(),
            type: z.string().nullable(),
        })
    ).nullable(),

    externalId: z.object({
        kpHD: z.string().nullable(),
        imdb: z.string().nullable(),
        tmdb: z.number().nullable(),
    }).nullable(),
    
    logo: z.object({ url: z.string().nullable() }).nullable(),

    poster: z.object({
        url: z.string().nullable(),
        previewUrl: z.string().nullable(),
    }).nullable(),

    backdrop: z.object({
        url: z.string().nullable(),
        previewUrl: z.string().nullable(),
    }).nullable(),

    rating: z.object({
        kp: z.number().nullable(),
        imdb: z.number().nullable(),
        tmdb: z.number().nullable(),
        filmCritics: z.number().nullable(),
        russianFilmCritics: z.number().nullable(),
        await: z.number().nullable(),
    }).nullable(),

    votes: z.object({
        kp: z.string().nullable(),
        imdb: z.number().nullable(),
        tmdb: z.number().nullable(),
        filmCritics: z.number().nullable(),
        russianFilmCritics: z.number().nullable(),
        await: z.number().nullable(),
    }).nullable(),

    genres: z.array(z.object({ name: z.string() })).nullable(),
    countries: z.array(z.object({ name: z.string() })).nullable(),

    releaseYears: z.array(
        z.object({
            start: z.number().nullable(),
            end: z.number().nullable(),
        })
    ).nullable(),

    isSeries: z.boolean().nullable(),
    ticketsOnSale: z.boolean().nullable(),
    totalSeriesLength: z.number().nullable(),
    seriesLength: z.number().nullable(),
    ratingMpaa: z.string().nullable(),
    ageRating: z.number().nullable(),
    top10: z.number().nullable(),
    top250: z.number().nullable(),
    typeNumber: z.number().nullable(),
    status: z.string().nullable(),
});

export const SearchMovieResponseDtoV1_4Schema = z.object({
    docs: z.array(SearchMovieDtoV1_4Schema),
    total: z.number(),
    limit: z.number(),
    page: z.number(),
    pages: z.number(),
});

export type SearchMovieDtoV1_4Data = z.infer<typeof SearchMovieDtoV1_4Schema>;
export type SearchMovieResponseDtoV1_4Data = z.infer<typeof SearchMovieResponseDtoV1_4Schema>;