import './styles/App.css'
import Navbar from './components/navbar'
import Members from './components/Membres'
import Sorties from './components/Musiques'
import Events from './components/Events'
import Footer from './components/footer'

function App() {
  return (
    <div>


      <Navbar />




      <div className="pt-24">
        <section className="relative min-h-[70vh] bg-[url('/lollydusk4.jpg')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/40 via-gray-950/30 to-gray-950" />
          <div className="relative mx-auto flex min-h-[85vh] max-w-8xl items-end px-20 pb-15">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Lollydusk
              </h1>
              <p className="mt-3 text-white/80">
                LOLLYDUSK, c’est la rencontre de cinq musiciens passionnés, réunis autour d’un univers rock riche et vibrant. Nos origines et influences diverses nourrissent une musique à la fois intense et nuancée :
              </p>
              <p className="mt-3 text-white/80">
              • Un chanteur à la voix chaleureuse et aux mélodies subtiles, • Des guitares puissantes et aériennes, • Une section rythmique entêtante et inventive.
              </p>
            </div>
          </div>
        </section>



        <Sorties />

        <Members />

        <Events />

        <Footer />
      </div>
    </div>
      )
}

export default App
