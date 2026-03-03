'use server';
/**
 * @fileOverview An AI agent for intelligently populating ID3 tags for MP3 files
 * based on YouTube video metadata.
 *
 * - tagMp3Metadata - A function that handles the metadata tagging process.
 * - TagMp3MetadataInput - The input type for the tagMp3Metadata function.
 * - TagMp3MetadataOutput - The return type for the tagMp3Metadata function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TagMp3MetadataInputSchema = z.object({
  youtubeTitle: z.string().describe('The title of the YouTube video.'),
  youtubeDescription: z
    .string()
    .describe('The description of the YouTube video.'),
});
export type TagMp3MetadataInput = z.infer<typeof TagMp3MetadataInputSchema>;

const TagMp3MetadataOutputSchema = z.object({
  artist: z
    .string()
    .describe(
      'The artist of the song, derived from the video title or description. If multiple artists are implied, choose the primary one. If no clear artist, default to an empty string.'
    ),
  title: z
    .string()
    .describe(
      'The song title, derived from the video title. Exclude any non-song-title information like channel names or feature artists from the primary title.'
    ),
  album: z
    .string()
    .describe(
      'The album name of the song, if identifiable from the video metadata. If not identifiable, default to an empty string.'
    ),
  genre: z
    .string()
    .describe(
      'The genre of the music, if identifiable from the video metadata. If not identifiable, default to an empty string.'
    ),
});
export type TagMp3MetadataOutput = z.infer<typeof TagMp3MetadataOutputSchema>;

export async function tagMp3Metadata(
  input: TagMp3MetadataInput
): Promise<TagMp3MetadataOutput> {
  return tagMp3MetadataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tagMp3MetadataPrompt',
  input: {schema: TagMp3MetadataInputSchema},
  output: {schema: TagMp3MetadataOutputSchema},
  prompt: `You are an expert in music metadata tagging. Your task is to extract relevant ID3 tags (artist, title, album, genre) from YouTube video metadata.

Analyze the following YouTube video details:

Video Title: {{{youtubeTitle}}}
Video Description: {{{youtubeDescription}}}

Based on this information, provide the most accurate ID3 tags. If a field cannot be confidently determined, provide an empty string for that field.

Guidelines:
- **Artist**: Identify the primary artist. If there are featured artists, they should not be part of the main artist tag unless the main artist is unknown.
- **Title**: Extract the core song title. Remove any extraneous information like "(Official Video)", "(Feat. X)", channel names, or year. The title should represent the song itself.
- **Album**: If the video explicitly mentions an album name (e.g., in the title or description), use that. Otherwise, leave it empty.
- **Genre**: Determine the musical genre based on keywords in the title, description, or common knowledge about the artist. If uncertain, leave it empty.`,
});

const tagMp3MetadataFlow = ai.defineFlow(
  {
    name: 'tagMp3MetadataFlow',
    inputSchema: TagMp3MetadataInputSchema,
    outputSchema: TagMp3MetadataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
