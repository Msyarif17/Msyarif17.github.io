import Image from "next/image"
import { Bot, Boxes, Code2, Database, Globe, Layers, Plug, Server, type LucideIcon } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import type { PortfolioJSON, Skill } from "@/types/portfolio"

interface SkillsProps {
  data: PortfolioJSON
}

const categoryIcons: Record<string, LucideIcon> = {
  Language: Code2,
  Frontend: Layers,
  Framework: Boxes,
  Database,
  DevOps: Server,
  AI: Bot,
  Integration: Plug,
  Platform: Globe,
  Protocol: Code2,
}

const categoryLabels: Record<string, string> = {
  Language: "Bahasa & Web",
  Frontend: "Frontend",
  Framework: "Backend",
  Database: "Data & Storage",
  DevOps: "DevOps & Server",
  AI: "AI",
  Integration: "Integrasi API",
  Platform: "Platform",
  Protocol: "Protokol",
  Other: "Lainnya",
}

const categoryOf = (skill: Skill) => skill.category ?? "Other"

export default function Skills({ data }: SkillsProps) {
  const groups = [...new Set(data.skills.map(categoryOf))].map((name) => ({
    name,
    items: data.skills.filter((skill) => categoryOf(skill) === name),
  }))

  return (
    <section id="skills" aria-labelledby="skills-title" className="section-block">
      <div className="site-container">
        <BlurFade inView>
          <p className="eyebrow mb-4">Teknologi</p>
          <h2 id="skills-title" className="section-title">Teknologi yang saya gunakan.</h2>
        </BlurFade>

        <div className="mt-12 border-t border-border lg:mt-16">
          {groups.map((group) => {
            const Icon = categoryIcons[group.name] ?? Boxes
            const headingId = `skills-${group.name.toLowerCase()}`
            return (
              <BlurFade key={group.name} inView>
                <section
                  aria-labelledby={headingId}
                  className="grid gap-5 border-b border-border py-7 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12 lg:py-8"
                >
                  <div className="flex items-center justify-between gap-4 lg:justify-start lg:gap-3">
                    <h3 id={headingId} className="flex items-center gap-2.5 text-lg font-semibold leading-7">
                      <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                      {categoryLabels[group.name] ?? group.name}
                    </h3>
                    <span className="text-sm tabular-nums text-muted-foreground">
                      {group.items.length}
                      <span className="sr-only"> teknologi</span>
                    </span>
                  </div>

                  <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">
                    {group.items.map((skill) => (
                      <li key={skill.name} className="flex min-w-0 items-center gap-3 text-base leading-snug">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-sm bg-plate ring-1 ring-border">
                          {skill.logo ? (
                            <Image src={skill.logo} alt="" width={16} height={16} className="size-4 object-contain" />
                          ) : (
                            <Icon className="size-3.5 text-plate-foreground" aria-hidden="true" />
                          )}
                        </span>
                        <span className="min-w-0 break-words">{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </BlurFade>
            )
          })}
        </div>
      </div>
    </section>
  )
}
