import { PagesConfig } from "../config/pages.config"
import { Home, Search, Library } from "lucide-react"
import type { IMenuItem } from "../types/menu.types"

export const MENU_ITEMS: IMenuItem[] = [
  {
    icon: Home,
    name: "Home",
    link: PagesConfig.HOME
  },
  {
    icon: Search,
    name: "Search",
    link: PagesConfig.SEARCH
  },
  {
    name: "Liked Songs",
    link: PagesConfig.LIKED_SONGS
  }
]

export const LIBRARY_MENU_ITEMS: IMenuItem[] = [
  {
    icon: Library,
    name: "Playlists",
    link: PagesConfig.PLAYLISTS
  },
  {
    name: "Recently Played",
    link: PagesConfig.RECENTLY_PLAYED
  },
  {
    name: "Albums",
    link: PagesConfig.ALBUMS()
  },
  {
    name: "Artists",
    link: PagesConfig.ARTISTS()
  }
]
