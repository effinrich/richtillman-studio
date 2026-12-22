import { SidebarNav } from "forgekit-ui"

export interface SidebarItem {
  id: string
  label: string
  href: string
}

export interface SidebarGroup {
  label?: string
  items: SidebarItem[]
}

interface Props {
  groups: SidebarGroup[]
  activeId: string
}

export function Sidebar({ groups, activeId }: Props) {
  return (
    <SidebarNav
      groups={groups}
      activeId={activeId}
      aria-label="Documentation"
      className="forge-sidebar"
    />
  )
}
