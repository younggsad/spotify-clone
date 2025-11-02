import { observer } from "mobx-react-lite";
import { musicPlayerStore } from "@/store/store";
import { Heart, Music } from "lucide-react";
import { getTracksByArtist, getArtistById } from "@/data/helpers";
import { useNavigate } from "react-router-dom";

export const RightSidebar = observer(() => {
  const favorites = musicPlayerStore.favorites || [];
  const track = musicPlayerStore.currentTrack;
  const navigate = useNavigate();

  const handleToggleFavorite = () => {
    if (track) {
      musicPlayerStore.toggleFavorite(track);
    }
  };

  if (!track)
    return (
      <aside className="right-sidebar empty-sidebar flex flex-col items-center justify-center text-gray-400 p-6">
        <Music size={48} className="mb-3" />
        <p className="text-center">Выбери трек и окунись в музыку</p>
      </aside>
    );

  const artist = getArtistById(track.artistId);
  const isFavorite = favorites.some((f) => f.id === track.id);

  const artistTracks = artist ? getTracksByArtist(artist.id) : [];
  const image = artist?.image || artistTracks.slice(-1)[0]?.image || null;

  return (
    <aside className="right-sidebar bg-neutral-900 text-white p-4 flex flex-col items-center">
      {track.image && (
        <div className="track-image-container">
          <img
            src={track.image}
            alt={artist?.name || track.name}
            className="track-image"
          />
        </div>
      )}

      <h2 className="text-lg font-semibold mb-1">{track.name}</h2>
      <p className="text-gray-400 text-sm">{artist?.name || "Unknown Artist"}</p>

      <button
        onClick={handleToggleFavorite}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          color: isFavorite ? "#fff" : "#aaa",
          transition: "color 0.2s",
        }}
        title={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
      >
        <Heart
          size={26}
          fill={isFavorite ? "#fff" : "none"}
          stroke="#fff"
        />
      </button>

      {artist && (
        <>
          <div className="">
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
              <p className="sidebar-footer">Spotify-clone</p>
          </div>
        </>
      )}
    </aside>
  );
});
