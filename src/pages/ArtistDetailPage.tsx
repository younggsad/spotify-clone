import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { albums } from "@/data/album.data";
import { artists } from "@/data/artist.data";
import { getTracksByArtist } from "@/data/helpers";
import { Music } from "lucide-react";
import { observer } from "mobx-react-lite";
import { musicPlayerStore } from "@/store/store";
import "@/css/ArtistDetailPage.css";

const ArtistDetailPage: React.FC = observer(() => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const artist = artists.find((a) => a.id === id);

  if (!artist) {
    return (
      <div className="artist-page not-found">
        <p>Артист не найден.</p>
      </div>
    );
  }

  const tracks = getTracksByArtist(artist.id);

  // Локальное состояние вкладок
  const [activeTab, setActiveTab] = useState<"popular" | "all">("popular");

  // Разделяем треки
  const popularTracks = tracks.slice(0, 5);
  const visibleTracks = activeTab === "popular" ? popularTracks : tracks;

  const handlePlay = (track: typeof tracks[0]) => {
    musicPlayerStore.setPlaylist(tracks);
    musicPlayerStore.play(track);
  };

  return (
    <div className="artist-page">
      {/* Верхний блок */}
      <div className="artist-header">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Назад
        </button>

        <div className="artist-info">
          <img src={artist.image} alt={artist.name} className="artist-photo" />
          <div className="artist-meta">
            <p className="artist-label">АРТИСТ</p>
            <h1 className="artist-name">{artist.name}</h1>
            <p className="artist-tracks">
              {tracks.length} трек{tracks.length !== 1 ? "ов" : ""}
            </p>
          </div>
        </div>
      </div>

      {/* Вкладки треков */}
      <div className="tabs-container">
        <div className="tabs-buttons">
          <button
            className={`tab-btn ${
              activeTab === "popular" ? "active-tab" : ""
            }`}
            style={{
            padding: "15px 25px",
            marginRight: "10px",
            marginLeft: "435px",
            marginBottom: "10px",
            borderRadius: "20px",
            border: "none",
            cursor: "pointer",
            backgroundColor: activeTab === "popular" ? "#cb90ffff" : "#444",
            color: "white",
            fontSize: "16px",
            fontWeight: 600,
            transition: "0.3s",
          }}
            onClick={() => setActiveTab("popular")}
          >
            Популярные треки
          </button>
          <button
            className={`tab-btn ${activeTab === "all" ? "active-tab" : ""}`}
            style={{
            padding: "15px 25px",
            borderRadius: "20px",
            border: "none",
            cursor: "pointer",
            backgroundColor: activeTab === "all" ? "#cb90ffff" : "#444",
            color: "white",
            fontSize: "16px",
            fontWeight: 600,
            transition: "0.3s",
          }}
            onClick={() => setActiveTab("all")}
          >
            Все треки артиста
          </button>
        </div>

        {/* Треки */}
        <div className="tracks-container">
          {visibleTracks.length === 0 ? (
            <p className="no-tracks">
              <Music size={18} /> У этого артиста пока нет треков.
            </p>
          ) : (
            <div className="tracks-list">
              {visibleTracks.map((track, i) => {
                const isPlaying = musicPlayerStore.currentTrack?.id === track.id;

                return (
                  <div
                    key={track.id}
                    className={`track-card ${isPlaying ? "playing" : ""}`}
                    onClick={() => handlePlay(track)}
                  >
                    <div className="track-number">{i + 1}</div>
                    <img src={track.image} alt={track.name} className="track-img" />
                    <div className="track-info">
                      <p className="track-name">{track.name}</p>
                      <p className="track-artist">{artist.name}</p>
                    </div>

                    <button
                      className={`favorite-btn ${
                        musicPlayerStore.isFavorite(track.id)
                          ? "favorite-active"
                          : ""
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        musicPlayerStore.toggleFavorite(track);
                      }}
                    >
                      {musicPlayerStore.isFavorite(track.id)
                        ? "В избранном"
                        : "Добавить в избранное"}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Альбомы */}
      <div className="albums-page-container">
        <h2 className="albumsart-page-title">Альбомы</h2>
        {albums.filter((album) => album.artistId === artist.id).length === 0 ? (
          <p className="no-albums">
            <Music size={20} /> У этого артиста пока нет альбомов.
          </p>
        ) : (
          <div className="albums-grid">
            {albums
              .filter((album) => album.artistId === artist.id)
              .map((album) => (
                <Link
                  key={album.id}
                  to={`/albums/${album.id}`}
                  className="albums-card"
                >
                  <img
                    src={album.cover}
                    alt={album.title}
                    className="albums-cover"
                  />
                  <div className="albums-info">
                    <div className="albums-title">{album.title}</div>
                    <div className="albums-artist">
                      {artist.name} • {album.year}
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        )}
      </div>
    </div>
  );
});

export default ArtistDetailPage;