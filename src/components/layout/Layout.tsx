import type { PropsWithChildren } from "react"
import { LeftSidebar } from "@/components/layout/left-sidebar/LeftSidebar"
import { RightSidebar } from "@/components/layout/right-sidebar/RightSidebar"

export default function Layout({ children }: PropsWithChildren<unknown>) {
  return (
    <div>
      <LeftSidebar />
      <main>{children}</main>
      <RightSidebar />
    </div>
  )
}
