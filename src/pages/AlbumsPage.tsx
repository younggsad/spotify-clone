import { Link } from "react-router-dom";
import { albums } from "@/data/album.data";
import { getArtistById } from "@/data/helpers";
import "@/css/AlbumsPage.css";

export const AlbumsPage = () => {
  return (
    <div className="albums-page-container">
      <h1 className="albums-page-title">Albums</h1>
      <div className="albums-grid">
        {albums.map(album => {
          const artist = getArtistById(album.artistId);
          return (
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
                  {artist?.name || "Unknown Artist"} • {album.year}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
