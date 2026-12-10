import { ArrowUp } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import type { PortfolioJSON } from "@/types/portfolio"

interface FooterProps {
  data: PortfolioJSON
}

export default function Footer({ data }: FooterProps) {
  const { personal_info } = data

  return (
    <footer className="tint-navy relative h-(--footer-height)">
      <div className="site-container flex h-full items-center">
        <BlurFade inView className="flex w-full flex-col gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>&copy; {new Date().getFullYear()} {personal_info.name}. Seluruh hak dilindungi.</p>
            <p>Created with love by {personal_info.name}</p>
          </div>
          <a href="#home" className="focus-ring group inline-flex w-fit items-center gap-2 rounded-sm font-medium transition-colors duration-200 hover:text-foreground">
            Kembali ke atas
            <ArrowUp className="size-3.5 transition-[translate] duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </BlurFade>
      </div>
    </footer>
  )
}
