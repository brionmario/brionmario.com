import { ActionLink } from "@/components/ui/action-link"

export function OutroCta() {
  return (
    /*
     * The closing statement used to be the hero's twin: same brush face, same
     * centred axis, same full-height box. Two identical compositions at either
     * end of the page is what made the whole thing feel laid out by a
     * template.
     *
     * This one is built the other way round — type set hard against the left
     * edge and allowed to run past the right one, with the buttons on a ruled
     * bottom rail. It reads as the end of a page rather than a second hero.
     */
    <section className="relative flex min-h-[78vh] flex-col justify-end overflow-clip pt-24 pb-10">
      <h2 className="brush m-0 px-[5vw] text-[clamp(3rem,13.5vw,11rem)] leading-[0.86] sm:px-[4vw]">
        <span className="block">Let&rsquo;s build</span>
        {/*
          The second line is meant to run past the right edge, and the section
          clips it — a line that stops politely inside the margin is the safe
          choice, and the safe choice is what we are getting away from. Only
          from `sm` up, though: on a phone the bleed would eat most of the
          word, so there it is allowed to wrap like ordinary type.
        */}
        <span className="block sm:whitespace-nowrap">something great</span>
      </h2>

      <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-border px-[5vw] pt-10 sm:px-[4vw]">
        <ActionLink href="/blog" variant="solid">
          Read the blog
        </ActionLink>
        <ActionLink href="/projects">See projects</ActionLink>
      </div>
    </section>
  )
}
