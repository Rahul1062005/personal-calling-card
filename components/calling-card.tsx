import { ArrowUpRight } from 'lucide-react'

const PORTFOLIO_URL = 'https://rahul-kumar-portfolio-one.vercel.app'

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
      {children}
    </p>
  )
}

export function CallingCard() {
  return (
    <main
      aria-labelledby="name"
      className="flex w-full max-w-xl flex-col overflow-hidden rounded-xl bg-card text-card-foreground shadow-[0_1px_2px_rgba(4,120,87,0.08),0_12px_32px_rgba(4,120,87,0.10)] animate-in fade-in slide-in-from-bottom-2 duration-700 motion-reduce:animate-none"
    >
      <div className="h-2 bg-primary" aria-hidden="true" />
      <div className="flex flex-col gap-5 px-6 pt-8 pb-6 sm:px-8 sm:pt-9 sm:pb-8">
        <Label>Calling card</Label>
        <h1
          id="name"
          className="text-4xl font-bold leading-none tracking-tight text-balance sm:text-5xl"
        >
          Rahul Kumar
        </h1>
        <p className="text-[17px] leading-relaxed text-pretty">
          Final-year Cybersecurity student and Software Developer building
          desktop utilities, web apps, and AI security tools.
        </p>
        <p className="text-[15px] leading-relaxed text-muted-foreground text-pretty">
          Experienced in C++, Java, Linux system administration, and full-stack
          web development. Currently exploring AI red-teaming and building
          practical software tools.
        </p>

        <div className="flex flex-col gap-2">
          <Label>Open to</Label>
          <p className="text-[15px] leading-relaxed text-muted-foreground text-pretty">
            Software Engineering and Cybersecurity opportunities, as well as
            remote AI training, LLM evaluation, and AI red-teaming roles.
          </p>
        </div>

        <hr className="border-border" />

        <div className="flex flex-col gap-2">
          <Label>Reach me</Label>
          <a
            href={PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start break-all border-b-2 border-transparent pb-0.5 font-mono text-[15px] text-primary transition-colors hover:border-primary focus-visible:border-primary focus-visible:outline-none"
          >
            rahul-kumar-portfolio-one.vercel.app
            <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </main>
  )
}
