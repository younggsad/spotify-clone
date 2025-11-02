import React, { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import { Routes, Route, useNavigate } from "react-router-dom";

import { LeftSidebar } from "@/components/layout/left-sidebar/LeftSidebar";
import { RightSidebar } from "@/components/layout/right-sidebar/RightSidebar";
import { PlayerBar } from "@/components/player/PlayerBar";
import { ScrollToTop } from "@/components/Scroll/ScrollToTop";

import { tracks } from "@/data/tracks.data";
import { getArtistById } from "@/data/helpers";
import { musicPlayerStore } from "@/store/store";

import ArtistsPage from "@/pages/ArtistPage";
import SearchPage from "@/pages/SearchPage";
import { LikedSongs } from "@/pages/LikedSongs";
import RecentlyPlayed from "@/pages/RecentlyPlayed";
import ArtistDetailPage from "@/pages/ArtistDetailPage";
import { AlbumsPage } from "@/pages/AlbumsPage";
import { AlbumPage } from "@/pages/AlbumPage";
import { PlaylistsPage } from "@/pages/PlaylistsPage";
import { PlaylistPage } from "@/pages/PlaylistPage";
import NotFound from "@/pages/NotFound";

import "./App.css";

const HomePage: React.FC = observer(() => {
  const navigate = useNavigate();
  const [recommendedTracks, setRecommendedTracks] = useState<typeof tracks>([]);

  useEffect(() => {
    // Генерируем случайные рекомендации только один раз при загрузке
    const shuffled = [...tracks].sort(() => Math.random() - 0.5).slice(0, 10);
    setRecommendedTracks(shuffled);
  }, []);

  const handlePlay = (track: typeof tracks[0]) => {
    musicPlayerStore.setPlaylist(tracks);
    musicPlayerStore.play(track);
  };

  const handleToggleFavorite = (e: React.MouseEvent, track: typeof tracks[0]) => {
    e.stopPropagation();
    musicPlayerStore.toggleFavorite(track);
  };

  const popularTracks = tracks;

  return (
    <div>
      {/* Баннер */}
      <div className="welcome-banner smooth">
        <h1 className="welcome-title">Добро пожаловать 🎵</h1>
        <p className="welcome-subtitle">
          Слушай любимую музыку и открывай новые треки каждый день
        </p>
        <button
          className="welcome-btn"
          onClick={() => {
            if (tracks.length > 0) {
              const randomIndex = Math.floor(Math.random() * tracks.length);
              const randomTrack = tracks[randomIndex];
              musicPlayerStore.setPlaylist(tracks);
              musicPlayerStore.play(randomTrack);
            }
          }}
        >
          Начать прослушивание
        </button>
      </div>

      {/* Рекомендованные */}
      <section style={{ marginBottom: "50px" }}>
        <h2 className="page-title" style={{ fontSize: "2rem", marginBottom: "20px" }}>
          Рекомендованные для тебя
        </h2>

        <div className="recommendations-scroll">
          {recommendedTracks.map((track) => {
            const artist = getArtistById(track.artistId);
            const isPlaying = musicPlayerStore.currentTrack?.id === track.id;

            return (
              <div
                key={track.id}
                className={`track-card recommendation-card ${isPlaying ? "playing" : ""}`}
                onClick={() => handlePlay(track)}
              >
                <img src={track.image} alt={track.name} className="track-image" />
                <div className="track-info">
                  <h2 className="track-name">{track.name}</h2>
                  <p className="track-artist">{artist?.name}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Популярные */}
      <section>
        <h2 className="page-title" style={{ fontSize: "2rem", marginBottom: "20px" }}>
          Популярные треки
        </h2>
        <div className="tracks-list">
          {popularTracks.map((track) => {
            const artist = getArtistById(track.artistId);
            const isFav = musicPlayerStore.isFavorite(track.id);
            const isPlaying = musicPlayerStore.currentTrack?.id === track.id;

            return (
              <div
                key={track.id}
                className={`track-card ${isPlaying ? "playing" : ""}`}
                onClick={() => handlePlay(track)}
              >
                <img
                  src={track.image}
                  alt={artist?.name || "Unknown Artist"}
                  className="track-image"
                />
                <div className="track-info">
                  <h2>{track.name}</h2>
                  <p
                    onClick={(e) => {
                      e.stopPropagation();
                      if (artist) navigate(`/artists/${artist.id}`);
                    }}
                    className="track-artist"
                  >
                    {artist?.name || "Unknown Artist"}
                  </p>
                </div>
                <button
                  className={`favorite-btn ${isFav ? "favorite-active" : ""}`}
                  onClick={(e) => handleToggleFavorite(e, track)}
                >
                  {isFav ? "В избранном" : "Добавить в избранное"}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
});

const App: React.FC = observer(() => {
  useEffect(() => {
    musicPlayerStore.loadPlayerState();

    const handleBeforeUnload = () => {
      sessionStorage.setItem("tabClosed", "true");
      musicPlayerStore.savePlayerState();
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  return (
    <div className="app-container">
      <LeftSidebar />
      <main className="main-content">
        <ScrollToTop>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/artist" element={<ArtistsPage />} />
            <Route path="/artists/:id" element={<ArtistDetailPage />} />
            <Route path="/albums" element={<AlbumsPage />} />
            <Route path="/albums/:id" element={<AlbumPage />} />
            <Route path="/liked-songs" element={<LikedSongs />} />
            <Route path="/recently-played" element={<RecentlyPlayed />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/playlists" element={<PlaylistsPage />} />
            <Route path="/playlists/:id" element={<PlaylistPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ScrollToTop>
      </main>
      <RightSidebar />
      <PlayerBar />
    </div>
  );
});

export default App;
