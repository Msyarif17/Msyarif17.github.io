import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import type { Skill } from "@/types/portfolio"

const aliases: Record<string, string> = {
  tailwind: "tailwind css",
  reverb: "laravel reverb",
}

export function techLogos(skills: Skill[]) {
  const logos = new Map(skills.flatMap((skill) => (skill.logo ? [[skill.name.toLowerCase(), skill.logo] as const] : [])))
  return (name: string) => {
    const key = name.toLowerCase()
    return logos.get(aliases[key] ?? key)
  }
}

export function TechBadge({ name, logo }: { name: string; logo?: string }) {
  return (
    <Badge variant="outline" className="h-auto gap-1.5 rounded-sm bg-transparent px-2 py-1 text-xs font-normal text-muted-foreground">
      {logo ? (
        <span className="flex size-4 shrink-0 items-center justify-center rounded-[2px] bg-plate">
          <Image src={logo} alt="" width={12} height={12} className="size-3 object-contain" />
        </span>
      ) : null}
      {name}
    </Badge>
  )
}
