import { makeAutoObservable } from "mobx";
import { tracks } from "@/data/tracks.data";

export interface Playlist {
  id: string;
  title: string;
  cover: string;
  tracks: typeof tracks;
  createdAt: number;
}

class PlaylistStore {
  playlists: Playlist[] = [];

  constructor() {
    makeAutoObservable(this);
    this.loadFromLocalStorage();
  }

  createPlaylist(title: string, cover: string) {
    const newPlaylist: Playlist = {
      id: Date.now().toString(),
      title,
      cover,
      tracks: [],
      createdAt: Date.now(),
    };
    this.playlists.push(newPlaylist);
    this.saveToLocalStorage();
  }

  deletePlaylist(id: string) {
    this.playlists = this.playlists.filter(p => p.id !== id);
    this.saveToLocalStorage();
  }

  editPlaylist(id: string, newTitle: string, newCover?: string) {
    const playlist = this.playlists.find(p => p.id === id);
    if (playlist) {
      playlist.title = newTitle;
      if (newCover) playlist.cover = newCover;
      this.saveToLocalStorage();
    }
  }

  addTrackToPlaylist(playlistId: string, track: typeof tracks[0]) {
    const playlist = this.playlists.find(p => p.id === playlistId);
    if (playlist && !playlist.tracks.find(t => t.id === track.id)) {
      playlist.tracks.push(track);
      this.saveToLocalStorage();
    }
  }

  removeTrackFromPlaylist(playlistId: string, trackId: string) {
    const playlist = this.playlists.find(p => p.id === playlistId);
    if (playlist) {
      playlist.tracks = playlist.tracks.filter(t => t.id !== trackId);
      this.saveToLocalStorage();
    }
  }

  saveToLocalStorage() {
    localStorage.setItem("playlists", JSON.stringify(this.playlists));
  }

  loadFromLocalStorage() {
    const saved = localStorage.getItem("playlists");
    if (saved) this.playlists = JSON.parse(saved);
  }
}

export const playlistStore = new PlaylistStore();
