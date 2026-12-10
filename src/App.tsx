import Bento from './landing/Bento'
import Closing from './landing/Closing'
import Footer from './landing/Footer'
import Hero from './landing/Hero'
import Loader from './landing/Loader'
import Marquee from './landing/Marquee'
import Nav from './landing/Nav'
import Pricing from './landing/Pricing'
import Statement from './landing/Statement'
import Workflow from './landing/Workflow'
import Workspace from './landing/Workspace'
import useScrollMotion from './landing/useScrollMotion'

export default function App() {
  useScrollMotion()

  return (
    <>
      <Loader />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Workspace />
        <Workflow />
        <Bento />
        <Statement />
        <Pricing />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
