import { EmailLink } from "@/components/layout/email-link"
import { ActionLink, actionClass } from "@/components/ui/action-link"

export function OutroCta() {
  return (
    <section className="shell pt-[clamp(112px,12vw,184px)] pb-[clamp(96px,10vw,152px)] text-center">
      <h2 className="brush page-title m-0">
        Let&rsquo;s build
        <br />
        something great
      </h2>
      <p className="mx-auto mt-8 mb-0 max-w-[520px] text-[clamp(1.25rem,1.6vw,1.375rem)] leading-[1.55] text-muted-foreground">
        Have an event, a project or a login screen you&rsquo;d like to talk
        about? Email is the best way to reach me.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <EmailLink className={actionClass("solid")}>Send me an email</EmailLink>
        <ActionLink href="/blog">Read the blog</ActionLink>
      </div>
    </section>
  )
}
