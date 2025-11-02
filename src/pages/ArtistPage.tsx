import React from "react";
import { useNavigate } from "react-router-dom";
import { artists } from "@/data/artist.data";
import { getTracksByArtist } from "@/data/helpers";

const ArtistsPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-6">Artists</h1>

      <div className="grid grid-cols-5 gap-6">
        {artists.map((artist) => {
          const artistTracks = getTracksByArtist(artist.id);
          const image =
            artist.image ||
            artistTracks.slice(-1)[0]?.image ||
            null;

          return (
            <div
              key={artist.id}
              onClick={() => navigate(`/artists/${artist.id}`)}
              className="flex flex-col items-center bg-neutral-900 p-4 rounded-2xl hover:bg-neutral-800 transition cursor-pointer"
            >
              {image ? (
                <img
                  src={image}
                  alt={artist.name}
                  className="artist-image w-32 h-32 object-cover rounded-full mb-3"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-neutral-700 flex items-center justify-center mb-3">
                  <span className="text-lg font-semibold capitalize">
                    {artist.name[0]}
                  </span>
                </div>
              )}

              <p className="font-semibold capitalize mb-1">{artist.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ArtistsPage;
