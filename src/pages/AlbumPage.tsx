import { useParams, useNavigate } from "react-router-dom";
import { albums } from "@/data/album.data";
import { observer } from "mobx-react-lite";
import { musicPlayerStore } from "@/store/store";
import { getArtistById } from "@/data/helpers";
import "@/css/AlbumPage.css";
import type { tracks } from "@/data/tracks.data";

export const AlbumPage = observer(() => {
  const { id } = useParams();
  const navigate = useNavigate();
  const album = albums.find((a) => a.id === id);

  if (!album) return <div className="album-page-container">Альбом не найден</div>;

  const handlePlayAlbum = () => {
    if (album.tracks.length > 0) {
      musicPlayerStore.setPlaylist(album.tracks);
      musicPlayerStore.play(album.tracks[0]);
    }
  };

  const handleToggleFavoriteAlbum = () => {
    musicPlayerStore.toggleFavoriteAlbum(album);
  };

  const isFavorite = musicPlayerStore.isFavoriteAlbum(album.id);

  const handlePlayTrack = (track: typeof tracks[0]) => {
    musicPlayerStore.setPlaylist(album.tracks);
    musicPlayerStore.play(track);
  };

  return (
    <div className="album-page-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <div className="album-header">
        <img src={album.cover} alt={album.title} className="album-cover" />
        <div className="album-header-content">
          <h1 className="album-title">{album.title}</h1>

          <p
            className="album-artist cursor-pointer hover:underline hover:text-white transition"
            onClick={() => navigate(`/artists/${album.artistId}`)}
          >
            {getArtistById(album.artistId)?.name || "Unknown Artist"}
          </p>

          <p className="album-year">{album.year}</p>

          <div style={{ display: "flex", gap: "20px", marginTop: "10px" }}>
            <button className="album-play-btn" onClick={handlePlayAlbum}>
              Слушать альбом / Пауза
            </button>
            <button
              className={`album-play-btn ${isFavorite ? "favorite-active" : ""}`}
              onClick={handleToggleFavoriteAlbum}
            >
              {isFavorite ? "В избранном" : "Добавить в избранное"}
            </button>
          </div>
        </div>
      </div>

      <div className="tracks-list">
        {album.tracks.map((track, i) => {
          const artist = getArtistById(track.artistId);
          return (
              <div
                key={track.id}
                className={`track-card ${
                  musicPlayerStore.currentTrack?.id === track.id ? "playing" : ""
                }`}
                onClick={() => handlePlayTrack(track)}
              >
              <div className="track-number">{i + 1}</div>
              <img src={track.image} alt={track.name} className="track-img" />

              <div className="track-info">
                <span className="track-name">{track.name}</span>
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    if (artist) navigate(`/artists/${artist.id}`);
                  }}
                  className="track-artist cursor-pointer hover:underline hover:text-white transition"
                >
                  {artist?.name || "Unknown Artist"}
                </span>
              </div>

              {/* Справа длительность */}
              <div className="track-right">
                <span className="track-duration">
                  {Math.floor(track.duration / 60)}:
                  {(track.duration % 60).toString().padStart(2, "0")}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});
