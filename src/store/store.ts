import { makeAutoObservable } from "mobx";
import type { ITrack } from "@/types/track.types";
import { getArtistById } from "@/data/helpers";
import type { Album } from "@/types/album.types";

export interface IPlaylist {
  id: string;
  title: string;
  tracks: ITrack[];
}

class MusicPlayerStore {
  isPlaying = false;
  currentTrack: ITrack | null = null;
  audio: HTMLAudioElement | null = null;
  currentTime = 0;
  duration = 0;
  volume = 0.1;
  isRepeating = false;
  playlist: ITrack[] = [];
  currentIndex = 0;
  isShuffle = false;
  originalPlaylist: ITrack[] = []; 

  favorites: ITrack[] = [];
  recentlyPlayed: ITrack[] = [];
  favoriteAlbums: Album[] = [];

  constructor() {
    makeAutoObservable(this);
    this.loadFavorites();
    this.loadRecentlyPlayed();
    this.loadPlayerState();
    this.loadFavoriteAlbums();

    setInterval(() => this.savePlayerState(), 3000);
  }

  /** ================= Избранное ================= */
  addToFavorites(track: ITrack) {
    if (!this.isFavorite(track.id)) {
      this.favorites.push(track);
      this.saveFavorites();
    }
  }

  removeFromFavorites(trackId: string) {
    this.favorites = this.favorites.filter((t) => t.id !== trackId);
    this.saveFavorites();
  }

  isFavorite(trackId: string) {
    return this.favorites.some((t) => t.id === trackId);
  }

  toggleFavorite(track: ITrack) {
    this.isFavorite(track.id)
      ? this.removeFromFavorites(track.id)
      : this.addToFavorites(track);
  }

  saveFavorites() {
    try {
      localStorage.setItem("favorites", JSON.stringify(this.favorites));
    } catch (e) {
      console.error("Ошибка при сохранении избранного", e);
    }
  }

  loadFavorites() {
    try {
      const data = localStorage.getItem("favorites");
      if (data) this.favorites = JSON.parse(data);
    } catch (e) {
      console.error("Ошибка при загрузке избранного", e);
    }
  }

  /** ================= Плеер ================= */
  setPlaylist(tracks: ITrack[]) {
    this.playlist = tracks;
    
    // Если shuffle включён — перемешиваем при каждом новом плейлисте
    if (this.isShuffle) {
      const current = this.currentTrack;
      const remaining = this.playlist.filter(t => t.id !== current?.id);
      this.originalPlaylist = [...tracks];
      this.playlist = current ? [current, ...this.shuffleArray(remaining)] : this.shuffleArray([...tracks]);
      this.currentIndex = 0;
    }

    this.savePlayerState();
  }

  play(track: ITrack) {
    const index = this.playlist.findIndex((t) => t.id === track.id);
    if (index !== -1) this.currentIndex = index;

    // Если это тот же трек — просто переключаем Play/Pause
    if (this.currentTrack?.id === track.id && this.audio) {
      this.toggle();
      return;
    }

    // Останавливаем старый трек
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }

    // Создаём новый
    this.audio = new Audio(track.file);
    this.audio.volume = this.volume;
    this.currentTrack = track;
    this.isPlaying = true;
    this.addToRecentlyPlayed(track);
    this.savePlayerState();

    // === MEDIA SESSION API ===
    const artist = getArtistById(track.artistId);
    const appName = "Spotify Clone";

    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.name,
        artist: artist?.name || "Unknown Artist",
        album: appName,
        artwork: [
          { src: track.image, sizes: "96x96", type: "image/png" },
          { src: track.image, sizes: "128x128", type: "image/png" },
          { src: track.image, sizes: "192x192", type: "image/png" },
          { src: track.image, sizes: "256x256", type: "image/png" },
          { src: track.image, sizes: "512x512", type: "image/png" },
        ],
      });

      navigator.mediaSession.setActionHandler("play", () => this.resume());
      navigator.mediaSession.setActionHandler("pause", () => this.pause());
      navigator.mediaSession.setActionHandler("previoustrack", () => this.prevTrack());
      navigator.mediaSession.setActionHandler("nexttrack", () => this.nextTrack());
    }

    // === Заголовок вкладки браузера ===
    document.title = `${track.name} — ${artist?.name || "Unknown Artist"} | ${appName}`;

    // === Метаданные и обновление времени ===
    const updateDuration = () => {
      this.duration = this.audio!.duration || 0;
    };
    if (this.audio.readyState >= 1) updateDuration();
    else this.audio.onloadedmetadata = updateDuration;

    this.audio.ontimeupdate = () => {
      this.currentTime = this.audio!.currentTime;
    };

    this.audio.onended = () => {
      if (this.isRepeating) {
        this.seek(0);
        this.audio!.play();
      } else {
        this.nextTrack();
      }
    };

    // Старт воспроизведения
    this.audio.play().catch(() => {});
  }

  pause() {
    if (this.audio && this.isPlaying) {
      this.audio.pause();
      this.isPlaying = false;
      this.savePlayerState();
    }
  }

  resume() {
    if (this.audio && !this.isPlaying) {
      this.audio.play();
      this.isPlaying = true;
      this.savePlayerState();
    }
  }

  toggle() {
    if (!this.audio) return;
    this.isPlaying ? this.pause() : this.resume();
  }

  seek(time: number) {
    if (this.audio) {
      this.audio.currentTime = time;
      this.currentTime = time;
    }
  }

  toggleRepeat() {
    this.isRepeating = !this.isRepeating;
  }

  nextTrack() {
    if (this.playlist.length === 0) return;

    this.currentIndex = (this.currentIndex + 1) % this.playlist.length;
    this.play(this.playlist[this.currentIndex]);
  }

  prevTrack() {
    if (this.playlist.length === 0) return;
    this.currentIndex =
      (this.currentIndex - 1 + this.playlist.length) % this.playlist.length;
    this.play(this.playlist[this.currentIndex]);
  }

  setVolume(value: number) {
    this.volume = value;
    if (this.audio) this.audio.volume = value;
  }

  /* Recently Played */
  saveRecentlyPlayed() {
    try {
      localStorage.setItem("recentlyPlayed", JSON.stringify(this.recentlyPlayed));
    } catch (e) {
      console.error("Ошибка при сохранении Recently Played", e);
    }
  }

  loadRecentlyPlayed() {
    try {
      const data = localStorage.getItem("recentlyPlayed");
      if (data) this.recentlyPlayed = JSON.parse(data);
    } catch (e) {
      console.error("Ошибка при загрузке Recently Played", e);
    }
  }

  addToRecentlyPlayed(track: ITrack) {
    this.recentlyPlayed = this.recentlyPlayed.filter((t) => t.id !== track.id);
    this.recentlyPlayed.unshift(track);
    if (this.recentlyPlayed.length > 20) this.recentlyPlayed.pop();
    this.saveRecentlyPlayed();
  }

  /* Альбомы */
  playAlbum(tracks: ITrack[]) {
    if (!tracks || tracks.length === 0) return;
    this.setPlaylist(tracks);
    const firstTrack = this.isShuffle ? this.playlist[0] : tracks[0];
    this.play(firstTrack);
  }

  toggleFavoriteAlbum(album: Album) {
    const index = this.favoriteAlbums.findIndex((a) => a.id === album.id);
    if (index >= 0) {
      this.favoriteAlbums.splice(index, 1);
    } else {
      this.favoriteAlbums.push(album);
    }
    this.saveFavoriteAlbums();
  }

  saveFavoriteAlbums() {
    try {
      localStorage.setItem("favoriteAlbums", JSON.stringify(this.favoriteAlbums));
    } catch (e) {
      console.error("Ошибка при сохранении избранных альбомов", e);
    }
  }

  loadFavoriteAlbums() {
    try {
      const data = localStorage.getItem("favoriteAlbums");
      if (data) this.favoriteAlbums = JSON.parse(data);
    } catch (e) {
      console.error("Ошибка при загрузке избранных альбомов", e);
    }
  }

  isFavoriteAlbum(albumId: string) {
    return this.favoriteAlbums.some((a) => a.id === albumId);
  }

  savePlayerState() {
    try {
      const data = {
        playlist: this.playlist,
        currentTrack: this.currentTrack,
        currentIndex: this.currentIndex,
        currentTime: this.currentTime,
        volume: this.volume,
        duration: this.duration,
        isRepeating: this.isRepeating,
        isShuffle: this.isShuffle,
        lastActive: Date.now(),
      };
      localStorage.setItem("playerState", JSON.stringify(data));
    } catch (e) {
      console.error("Ошибка при сохранении состояния плеера:", e);
    }
  }

  loadPlayerState() {
    try {
      const data = localStorage.getItem("playerState");
      if (!data) return;

      const parsed = JSON.parse(data);

      // Проверяем время последней активности
      const now = Date.now();
      const lastActive = parsed.lastActive || 0;
      const hoursPassed = (now - lastActive) / (1000 * 60 * 60);

      // Если прошло больше 2 часов — очищаем состояние
      if (hoursPassed > 2) {
        localStorage.removeItem("playerState");
        return;
      }

      const { playlist, currentTrack, currentIndex, currentTime, volume, duration } = parsed;

      this.isRepeating = parsed.isRepeating || false;
      this.isShuffle = parsed.isShuffle || false;

      if (currentTrack) {
        this.playlist = playlist || [];
        this.currentTrack = currentTrack;
        this.currentIndex = currentIndex || 0;
        this.volume = volume ?? 1;
        this.duration = duration || 0;
        this.isPlaying = false;

        // Создаём аудио
        this.audio = new Audio(this.currentTrack?.file);
        this.audio.volume = this.volume;

        this.audio.onloadedmetadata = () => {
          this.duration = this.audio!.duration || duration || 0;
          this.audio!.currentTime = currentTime || 0;
          this.currentTime = this.audio!.currentTime;
        };

        this.audio.ontimeupdate = () => {
          this.currentTime = this.audio!.currentTime;
        };

        this.audio.load();
      }
    } catch (e) {
      console.error("Ошибка при восстановлении состояния плеера:", e);
    }
  }

    toggleShuffle() {
    this.isShuffle = !this.isShuffle;

    if (this.isShuffle) {
      // Сохраняем оригинальный порядок, чтобы потом восстановить
      this.originalPlaylist = [...this.playlist];
      // Перемешиваем треки, но оставляем текущий трек первым
      const current = this.currentTrack;
      const remaining = this.playlist.filter((t) => t.id !== current?.id);
      this.playlist = [current!, ...this.shuffleArray(remaining)];
      this.currentIndex = 0;
    } else {
      // Возвращаем исходный порядок
      const current = this.currentTrack;
      this.playlist = [...this.originalPlaylist];
      this.currentIndex = this.playlist.findIndex((t) => t.id === current?.id);
    }
  }

  shuffleArray(array: ITrack[]) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

}

export const musicPlayerStore = new MusicPlayerStore();
