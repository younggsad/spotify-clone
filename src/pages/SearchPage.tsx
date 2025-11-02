import React, { useState } from "react";
import { Link } from "react-router-dom";
import { tracks } from "@/data/tracks.data";
import { artists } from "@/data/artist.data";
import { albums } from "@/data/album.data";
import { musicPlayerStore } from "@/store/store";
import { getArtistById } from "@/data/helpers";
import "@/css/SearchPage.css";

const SearchPage: React.FC = () => {
  const [query, setQuery] = useState("");

  const filteredTracks = tracks.filter((t) => {
    const artist = getArtistById(t.artistId);
    return (
      t.name.toLowerCase().includes(query.toLowerCase()) ||
      artist?.name.toLowerCase().includes(query.toLowerCase())
    );
  });

  const filteredArtists = artists.filter((a) =>
    a.name.toLowerCase().includes(query.toLowerCase())
  );

  const filteredAlbums = albums.filter((album) => {
  const artist = getArtistById(album.artistId);
  return (
    album.title.toLowerCase().includes(query.toLowerCase()) ||
    artist?.name.toLowerCase().includes(query.toLowerCase())
    );
  });


  const handlePlay = (track: typeof tracks[0]) => {
    musicPlayerStore.setPlaylist(tracks);
    musicPlayerStore.play(track);
  };

  return (
    <div className="main-content search-page">
      <h1 className="search-title">Search</h1>

      <input
        type="text"
        placeholder="Искать треки, артистов или альбомы..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />

      {/* Артисты */}
      {filteredArtists.length > 0 && (
        <div className="search-artists">
          <h2>Artists</h2>
          <div className="search-artists-grid">
            {filteredArtists.map((artist) => (
              <Link
                key={artist.id}
                to={`/artists/${artist.id}`}
                className="artist-card-search"
              >
                <img
                  src={
                    artist.image ||
                    tracks.filter((t) => t.artistId === artist.id).slice(-1)[0]
                      ?.image ||
                    "/images/default-artist-white.svg"
                  }
                  alt={artist.name}
                />
                <p className="artist-name-search">{artist.name}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Треки */}
      {filteredTracks.length > 0 && (
        <div className="search-tracks">
          <h2>Tracks</h2>
          <div className="search-tracks-grid">
            {filteredTracks.map((track) => {
              const artist = getArtistById(track.artistId);
              return (
                <div
                  key={track.file}
                  className="track-card-search"
                  onClick={() => handlePlay(track)}
                >
                  <img
                    src={track.image || "/images/default-track-white.svg"}
                    alt={track.name}
                  />
                  <p className="track-name-search">{track.name}</p>
                  {artist && (
                    <Link
                      to={`/artists/${artist.id}`}
                      className="track-artist-search-link"
                    >
                      {artist.name}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Альбомы */}
      {filteredAlbums.length > 0 && (
        <div className="search-albums">
          <h2 className="search-albums-title">Albums</h2>
          <div className="search-albums-grid">
            {filteredAlbums.map((album) => {
              const artist = getArtistById(album.artistId);
              return (
                <Link
                  key={album.id}
                  to={`/albums/${album.id}`}
                  className="album-card-search"
                >
                  <img
                    src={album.cover}
                    alt={album.title}
                    className="album-cover-search"
                  />
                  <p className="album-title-search">{album.title}</p>
                  <p className="album-artist-search">{artist?.name}</p>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {query &&
        filteredTracks.length === 0 &&
        filteredArtists.length === 0 && (
          <p className="search-empty">Ничего не найдено</p>
        )}
    </div>
  );
};

export default SearchPage;
