import { observer } from "mobx-react-lite";
import { Link } from "react-router-dom";
import { playlistStore } from "@/store/playlistStore";
import "@/css/AlbumsPage.css";
import "@/css/PlaylistsPage.css";
import { useState } from "react";

export const PlaylistsPage = observer(() => {
  const [title, setTitle] = useState("");
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string>("");

  const handleCreate = () => {
    if (title.trim() && coverFile) {
      const reader = new FileReader();
      reader.onload = () => {
        const coverDataUrl = reader.result as string;
        playlistStore.createPlaylist(title, coverDataUrl);
        setTitle("");
        setCoverFile(null);
        setCoverPreview("");
      };
      reader.readAsDataURL(coverFile);
    }
  };

  return (
    <div className="albums-page-container">
      <h1 className="albums-page-title">Playlists</h1>

      <div className="create-playlist-wrapper">
        <div className="create-playlist-form">
          <input
            type="text"
            placeholder="Название плейлиста"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="playlist-input"
          />

          <label className="playlist-file-label">
            {coverPreview ? "Обложка выбрана" : "Выберите обложку"}
            <input
              type="file"
              accept="image/*"
              className="playlist-file-input"
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                setCoverFile(file);
                if (file) setCoverPreview(URL.createObjectURL(file));
              }}
            />
          </label>

          <button className="album-play-btn" onClick={handleCreate}>
            Создать плейлист
          </button>
        </div>
      </div>

      <div className="albums-grid">
        {playlistStore.playlists.map((p) => (
          <div key={p.id} className="albums-card">
            <Link to={`/playlists/${p.id}`}>
              <img src={p.cover} alt={p.title} className="albums-cover" />
            </Link>
            <div className="albums-info">
              <div className="albums-title">{p.title}</div>
              <button
                className="album-play-btn mt-2"
                onClick={() => playlistStore.deletePlaylist(p.id)}
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});
