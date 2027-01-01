import { ActionLink } from "@/components/ui/action-link"

export function OutroCta() {
  return (
    <section className="shell pt-[clamp(112px,12vw,184px)] pb-[clamp(96px,10vw,152px)] text-center">
      <h2 className="brush page-title m-0">
        Let&rsquo;s build
        <br />
        something great
      </h2>
      <p className="mx-auto mt-8 mb-0 max-w-[520px] text-[clamp(1.25rem,1.6vw,1.375rem)] leading-[1.55] text-muted-foreground">
        Start with something I&rsquo;ve written, or pick up one of the projects
        and make it your own.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <ActionLink href="/blog" variant="solid">
          Read the blog
        </ActionLink>
        <ActionLink href="/projects">See the projects</ActionLink>
      </div>
    </section>
  )
}
