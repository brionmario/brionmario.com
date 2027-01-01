import { Building } from "@/components/home/building"
import { HeroImmersive } from "@/components/home/hero-immersive"
import { Intro } from "@/components/home/intro"
import { OutroCta } from "@/components/home/outro-cta"
import { Speaking } from "@/components/home/speaking"
import { Writing } from "@/components/home/writing"

export default function HomePage() {
  return (
    <>
      <HeroImmersive />
      <Intro />
      <Building />
      <Writing />
      <Speaking />
      <OutroCta />
    </>
  )
}
