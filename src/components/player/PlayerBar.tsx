import { observer } from "mobx-react-lite";
import { musicPlayerStore } from "@/store/store";
import { Play, Pause, Volume, SkipBack, SkipForward, Repeat, Heart, Shuffle} from "lucide-react";
import { getArtistById } from "@/data/helpers";
import "@/App.css";

export const PlayerBar = observer(() => {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    audio,
    isRepeating,
    favorites,
  } = musicPlayerStore;

  if (!currentTrack) return null;

  const artist = getArtistById(currentTrack.artistId);

  const handlePlay = () => {
    musicPlayerStore.play(currentTrack);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    if (audio) {
      audio.currentTime = newTime;
      musicPlayerStore.currentTime = newTime;
    }
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const volume = Number(e.target.value) / 100;
    musicPlayerStore.setVolume(volume);
  };

  const handleToggleFavorite = () => {
    musicPlayerStore.toggleFavorite(currentTrack);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const isFavorite = favorites.some((f) => f.name === currentTrack.name);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#222",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "11px 24px",
        color: "#fff",
        zIndex: 50,
        gap: "20px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        {/* Обложка трека */}
        {currentTrack.image && (
          <img
            src={currentTrack.image}
            alt={currentTrack.name}
            style={{
              width: "60px",
              height: "60px",
              objectFit: "cover",
              borderRadius: "6px",
            }}
          />
        )}

        {/* Информация о треке */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            minWidth: "150px",
          }}
        >
          <p
            style={{
              margin: 0,
              fontWeight: 600,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {currentTrack.name}
          </p>
          <p
            style={{
              margin: "2px 0 0",
              fontSize: "15px",
              color: "#ccc",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {artist?.name || "Unknown Artist"}
          </p>
        </div>

        {/* Кнопки управления */}
        <div className="player-controls flex items-center gap-4">
          <button onClick={() => musicPlayerStore.prevTrack()} className="player-button">
            <SkipBack size={28} />
          </button>

          <button onClick={handlePlay} className="player-button play-pause">
            {isPlaying ? <Pause size={28} /> : <Play size={28} />}
          </button>

          <button onClick={() => musicPlayerStore.nextTrack()} className="player-button">
            <SkipForward size={28} />
          </button>
        </div>

        {/* Левая панель: Повтор и Избранное */}
        
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <button
            onClick={() => musicPlayerStore.toggleShuffle()}
            className={musicPlayerStore.isShuffle ? "active-shuffle" : ""}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: musicPlayerStore.isShuffle ? "#ffffffff" : "#aaa",
            }}
          >
            <Shuffle size={24} />
          </button>

          <button
            onClick={() => musicPlayerStore.toggleRepeat()}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: isRepeating ? "#fff" : "#aaa",
            }}
            title="Повтор трека"
          >
            <Repeat size={24} />
          </button>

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
              size={24}
              fill={isFavorite ? "#fff" : "none"}
              stroke="#fff"
            />
          </button>
        </div>

        {/* Полоса прогресса */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: 260,
          }}
        >
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            style={{
              width: "100%",
              marginTop: 15,
              height: "10px",
              borderRadius: "5px",
              background: "#555",
              accentColor: "#fff",
              outline: "none",
              cursor: "pointer",
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              fontSize: 15,
              marginTop: 6,
              color: "#fff",
            }}
          >
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Регулятор громкости */}
        <div className="flex items-center gap-3">
          <Volume size={20} className="text-white" />
          <input
            type="range"
            min={0}
            max={100}
            defaultValue={musicPlayerStore.volume * 100}
            onChange={handleVolume}
            className="w-28 h-3 rounded bg-gray-600 accent-white cursor-pointer"
            style={{
              accentColor: "#fff",
              marginBottom: 5,
            }}
          />
        </div>
      </div>
    </div>
  );
});
