import { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import { musicPlayerStore } from "@/store/store";
import { Heart } from "lucide-react";
import { getArtistById } from "@/data/helpers";
import { Link, useNavigate } from "react-router-dom";
import "@/css/LikedSongs.css";

export const LikedSongs = observer(() => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<"tracks" | "albums">(
    () => (localStorage.getItem("likedTab") as "tracks" | "albums") || "tracks"
  );

  const { favorites, favoriteAlbums } = musicPlayerStore;

  useEffect(() => {
    localStorage.setItem("likedTab", activeTab);
  }, [activeTab]);

  const handlePlayTrack = (track: typeof favorites[0]) => {
    musicPlayerStore.setPlaylist(favorites);
    musicPlayerStore.play(track);
  };

  return (
    <div className="liked-container">
      <h1 className="liked-title">Favourites</h1>

      {/* Вкладки */}
      <div className="liked-tabs" style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
        <button
          className={`tab-btn ${activeTab === "tracks" ? "active" : ""}`}
          style={{
            padding: "15px 25px",
            borderRadius: "20px",
            border: "none",
            cursor: "pointer",
            backgroundColor: activeTab === "tracks" ? "#cb90ffff" : "#444",
            color: "white",
            fontWeight: activeTab === "tracks" ? 600 : 400,
            transition: "0.3s",
          }}
          onClick={() => setActiveTab("tracks")}
        >
          Треки
        </button>

        <button
          className={`tab-btn ${activeTab === "albums" ? "active" : ""}`}
          style={{
            padding: "15px 25px",
            borderRadius: "20px",
            border: "none",
            cursor: "pointer",
            backgroundColor: activeTab === "albums" ? "#cb90ffff" : "#444",
            color: "white",
            fontWeight: activeTab === "albums" ? 600 : 400,
            transition: "0.3s",
          }}
          onClick={() => setActiveTab("albums")}
        >
          Альбомы
        </button>
      </div>

      {/*Вкладка ТРЕКОВ*/}
      {activeTab === "tracks" && (
        <>
          {!favorites || favorites.length === 0 ? (
            <div className="liked-empty">
              <Heart size={70} className="liked-empty-icon" />
              <p className="empty-p">У тебя пока нет избранных треков</p>
            </div>
          ) : (
            <div className="tracks-list">
              {favorites.map((track) => {
                const artist = getArtistById(track.artistId);
                const isPlaying = musicPlayerStore.currentTrack?.id === track.id;

                return (
                  <div
                    key={track.id}
                    className={`track-card ${isPlaying ? "playing" : ""}`}
                    onClick={() => handlePlayTrack(track)}
                  >
                    <img
                      src={track.image}
                      alt={artist?.name || "Unknown Artist"}
                      className="track-image"
                    />
                    <div className="track-info">
                      <h2 className="track-name">{track.name}</h2>
                      <p
                        onClick={(e) => {
                          e.stopPropagation();
                          if (artist) navigate(`/artists/${artist.id}`);
                        }}
                        className="track-artist cursor-pointer hover:underline hover:text-white transition mt-2"
                      >
                        {artist?.name || "Unknown Artist"}
                      </p>
                    </div>

                    <button
                      className={`favorite-btn ${
                        musicPlayerStore.isFavorite(track.id) ? "favorite-active" : ""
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
        </>
      )}

      {/*Вкладка АЛЬБОМОВ*/}
      {activeTab === "albums" && (
        <>
          {!favoriteAlbums || favoriteAlbums.length === 0 ? (
            <div className="liked-empty">
              <Heart size={70} className="liked-empty-icon" />
              <p className="empty-p">У тебя пока нет избранных альбомов</p>
            </div>
          ) : (
            <div className="albums-grid">
              {favoriteAlbums.map((album) => {
                const artist = getArtistById(album.artistId);
                return (
                  <div key={album.id} className="albums-card">
                    <Link to={`/albums/${album.id}`}>
                      <img
                        src={album.cover}
                        alt={album.title}
                        className="albums-cover"
                      />
                    </Link>
                    <div className="albums-info">
                      <div className="albums-title">{album.title}</div>
                      <div className="albums-artist">
                        {artist?.name || "Unknown Artist"} • {album.year}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
});
