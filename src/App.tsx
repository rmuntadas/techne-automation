import Header from './components/Header'
import Hero from './components/Hero'
import IntroSupport from './components/IntroSupport'
import Industries from './components/Industries'
import Expertise from './components/Expertise'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import WhoWeAre from './components/WhoWeAre'
import CoreValues from './components/CoreValues'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <IntroSupport />
        <Industries />
        <Expertise />
        <Services />
        <WhyChooseUs />
        <WhoWeAre />
        <CoreValues />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
