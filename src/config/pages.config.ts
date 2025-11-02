export class PagesConfig {
  static HOME = "/"
  static SEARCH = "/search"
  static PLAYLISTS = "/playlists"
  static RECENTLY_PLAYED = "/recently-played"
  static LIKED_SONGS = "/liked-songs"

  static ALBUMS(id?: string) {
    return id ? `/albums/${id}` : "/albums"
  }

  static ARTISTS(id?: string) {
    return id ? `/artist/${id}` : "/artist"
  }
}
