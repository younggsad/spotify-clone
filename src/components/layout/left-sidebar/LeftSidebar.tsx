import { NavLink } from "react-router-dom";
import { Home, Search, User, Disc, Heart, Clock, Music } from "lucide-react";
import { PagesConfig } from "@/config/pages.config";

export function LeftSidebar() {
  // Основное меню
  const mainMenu = [
    { name: "Home", icon: Home, link: PagesConfig.HOME },
    { name: "Search", icon: Search, link: PagesConfig.SEARCH },
    { name: "Liked Songs", icon: Heart, link: PagesConfig.LIKED_SONGS },
  ];

  // Библиотека
  const libraryMenu = [
    { name: "Playlists", icon: Music, link: PagesConfig.PLAYLISTS },
    { name: "Recently Played", icon: Clock, link: PagesConfig.RECENTLY_PLAYED },
    { name: "Albums", icon: Disc, link: PagesConfig.ALBUMS() },
    { name: "Artists", icon: User, link: PagesConfig.ARTISTS() },
  ];

  const renderMenu = (items: typeof mainMenu) =>
    items.map((item, idx) => (
      <li key={idx} className="menu-item">
        <NavLink
          to={item.link}
          className={({ isActive }) =>
            `flex items-center gap-3 p-2 rounded hover:bg-white/10 transition-colors ${
              isActive ? "bg-white/20 font-semibold" : ""
            }`
          }
        >
          {item.icon && <item.icon className="w-5 h-5" />}
          <span className="text-white">{item.name}</span>
        </NavLink>
      </li>
    ));

  return (
    <aside className="left-sidebar w-60 p-4 bg-[#111] h-full flex flex-col">
      <ul className="flex flex-col gap-4 list-none p-0 m-0">{renderMenu(mainMenu)}</ul>

      <hr className="my-4 border-gray-700" />

      <ul className="flex flex-col gap-4 list-none p-0 m-0">{renderMenu(libraryMenu)}</ul>
    </aside>
  );
}
