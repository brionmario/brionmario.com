import { HeroImmersive } from "@/components/home/hero-immersive"
import { ManifestoStage } from "@/components/home/manifesto-stage"
import { OutroCta } from "@/components/home/outro-cta"
import { MarqueeBand } from "@/components/layout/marquee-band"

/*
 * The band between the hero and the manifesto is doing structural work: three
 * full-height centred sections in a row gave the page one flat rhythm, and the
 * band is a short, loud, full-bleed beat between two long quiet ones.
 */
const WORK = [
  "Identity",
  "OAuth 2.1",
  "Design systems",
  "Open source",
  "Passkeys",
  "Developer experience",
]

export default function HomePage() {
  return (
    <>
      <HeroImmersive />
      <MarqueeBand items={WORK} />
      <ManifestoStage />
      <OutroCta />
    </>
  )
}
