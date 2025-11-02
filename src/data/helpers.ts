import { artists } from "./artist.data";
import { tracks } from "./tracks.data";

export const getArtistById = (id: string) => artists.find(a => a.id === id);
export const getTracksByArtist = (artistId: string) =>
  tracks.filter(t => t.artistId === artistId);
