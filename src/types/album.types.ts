import type { ITrack } from "./track.types";

export interface Album {
  id: string;
  title: string;
  artistId: string;
  cover: string;
  year: number;
  tracks: ITrack[];
}
