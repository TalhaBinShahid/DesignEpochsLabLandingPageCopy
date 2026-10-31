import Closing from './landing/Closing'
import Compute from './landing/Compute'
import Export from './landing/Export'
import Faq from './landing/Faq'
import Footer from './landing/Footer'
import Hero from './landing/Hero'
import Manifesto from './landing/Manifesto'
import Nav from './landing/Nav'
import Pricing from './landing/Pricing'
import Recovery from './landing/Recovery'
import Review from './landing/Review'
import Stack from './landing/Stack'
import Workflow from './landing/Workflow'
import Workspace from './landing/Workspace'
import useScrollMotion from './landing/useScrollMotion'

export default function App() {
  useScrollMotion()

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Manifesto />
        <Workspace />
        <Workflow />
        <Review />
        <Recovery />
        <Compute />
        <Export />
        <Stack />
        <Pricing />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
