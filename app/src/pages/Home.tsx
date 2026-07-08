import FluidField from '../sections/FluidField'
import Navigation from '../sections/Navigation'
import Hero from '../sections/Hero'
import Platform from '../sections/Platform'
import Intelligence from '../sections/Intelligence'
import Footer from '../sections/Footer'
import { useLenis } from '../hooks/useLenis'

export default function Home() {
  useLenis()

  return (
    <>
      <FluidField />
      <Navigation />
      <main>
        <Hero />
        <Platform />
        <Intelligence />
      </main>
      <Footer />
    </>
  )
}
