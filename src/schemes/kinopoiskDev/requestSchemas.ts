import { z } from "zod";

const SearchMovieRequestDtoV1_4Schema = z.object({
    limit: z.number().optional(),
    page: z.number().optional(),
    query: z.string(),
});

export type SearchMovieRequestDtoV1_4Data = z.infer<typeof SearchMovieRequestDtoV1_4Schema>;