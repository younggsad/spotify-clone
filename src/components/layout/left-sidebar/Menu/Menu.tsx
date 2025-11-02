import type { IMenuItem } from "@/types/menu.types"

interface Props {
  items: IMenuItem[]
  title?: string
}

export function Menu({ items, title }: Props) {
  return (
    <div>
      {title && <h2>{title}</h2>}
      <ul>
        {items.map((item, idx) => (
          <li key={idx}>
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
