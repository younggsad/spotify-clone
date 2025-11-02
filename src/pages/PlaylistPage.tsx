import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { musicPlayerStore } from "@/store/store";
import { playlistStore } from "@/store/playlistStore";
import { tracks } from "@/data/tracks.data";
import { getArtistById } from "@/data/helpers";
import "@/css/AlbumPage.css";
import "@/css/SearchPage.css";
import { PlusCircle, Trash2 } from "lucide-react";

export const PlaylistPage = observer(() => {
  const { id } = useParams();
  const navigate = useNavigate();
  const playlist = playlistStore.playlists.find((p) => p.id === id);
  const [query, setQuery] = useState("");

  if (!playlist)
    return <div className="album-page-container">Плейлист не найден</div>;

  const handlePlay = () => {
    if (playlist.tracks.length > 0) {
      musicPlayerStore.setPlaylist(playlist.tracks);
      musicPlayerStore.play(playlist.tracks[0]);
    }
  };

  const handlePlayTrack = (track: typeof tracks[0]) => {
    musicPlayerStore.setPlaylist(playlist.tracks);
    musicPlayerStore.play(track);
  };

  const handleAddTrack = (track: typeof tracks[0]) => {
    playlistStore.addTrackToPlaylist(playlist.id, track);
  };

  const handleRemoveTrack = (trackId: string) => {
    playlistStore.removeTrackFromPlaylist(playlist.id, trackId);
  };

  const filteredTracks = tracks.filter((t) => {
    const artist = getArtistById(t.artistId);
    return (
      t.name.toLowerCase().includes(query.toLowerCase()) ||
      artist?.name.toLowerCase().includes(query.toLowerCase())
    );
  });

  return (
    <div className="album-page-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <div className="album-header">
        <img src={playlist.cover} alt={playlist.title} className="album-cover" />
        <div className="album-header-content">
          <h1 className="album-title">{playlist.title}</h1>

          <button className="album-play-btn" onClick={handlePlay}>
            ▶ Слушать / Пауза
          </button>
        </div>
      </div>

      {/* Список треков */}
      <div className="tracks-list">
        {playlist.tracks.length === 0 && (
          <div className="empty-tracks-wrapper">
            <p className="empty-text">
              Пока нет треков. Добавь их через поиск ниже
            </p>
          </div>
        )}

        {playlist.tracks.map((track, i) => {
          const artist = getArtistById(track.artistId);
          const isPlaying = musicPlayerStore.currentTrack?.id === track.id;

          return (
            <div
              key={track.id}
              className={`track-card ${isPlaying ? "playing" : ""}`}
              onClick={() => handlePlayTrack(track)}
            >
              <div className="track-number">{i + 1}</div>
              <img src={track.image} alt={track.name} className="track-img" />

              <div className="track-info flex flex-col">
                <span className="track-name">{track.name}</span>
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    if (artist) navigate(`/artists/${artist.id}`);
                  }}
                  className="track-artist cursor-pointer hover:underline hover:text-white transition mt-2"
                >
                  {artist?.name || "Unknown Artist"}
                </span>
              </div>

              <div className="track-right">
                <div className="track-duration">
                  {Math.floor(track.duration / 60)}:
                  {(track.duration % 60).toString().padStart(2, "0")}
                </div>
                <Trash2
                  size={30}
                  className="remove-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveTrack(track.id);
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Поиск для добавления */}
      <div className="search-section mt-10">
        <h2 className="search-title">Добавить трек</h2>

        <input
          type="text"
          placeholder="Найди трек по названию или артисту..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />

        {query && (
          <div className="search-tracks-grid">
            {filteredTracks.length > 0 ? (
              filteredTracks.map((track) => {
                const artist = getArtistById(track.artistId);
                return (
                  <div key={track.id} className="track-card-search">
                    <img
                      src={track.image || "/images/default-track-white.svg"}
                      alt={track.name}
                    />
                    <div>
                      <p className="track-name-search">{track.name}</p>
                      {artist && (
                        <p className="track-artist-search">{artist.name}</p>
                      )}
                    </div>
                    <button
                      className="album-play-btn"
                      onClick={() => handleAddTrack(track)}
                    >
                      <PlusCircle size={20} style={{ marginRight: 6 }} />
                      Добавить
                    </button>
                  </div>
                );
              })
            ) : (
              <p className="search-empty"></p>
            )}
          </div>
        )}
      </div>
    </div>
  );
});
