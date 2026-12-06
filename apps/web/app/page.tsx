import { HeroImmersive } from "@/components/home/hero-immersive"
import { Lately } from "@/components/home/lately"
import { ManifestoStage } from "@/components/home/manifesto-stage"
import { OutroCta } from "@/components/home/outro-cta"

export default function HomePage() {
  return (
    <>
      <HeroImmersive />
      <ManifestoStage />
      <Lately />
      <OutroCta />
    </>
  )
}
