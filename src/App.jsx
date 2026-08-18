import Nav from './components/Nav'
import Landing from './components/Landing'
import DestinationSection from './components/DestinationSection'

const DESTINATIONS = [
  {
    id: 'indonesia',
    index: '01',
    name: 'Indonesia',
    tagline: 'A thousand islands scattered like jade on the sea.',
    description:
      "You simply can't beat the island hopping across Raja Ampat — turquoise lagoons, karst cliffs, and some of the best diving on Earth. Bali's rice terraces and temples are magic too, and the warungs serve the kind of rendang and satay you'll think about for months.",
    capital: 'Jakarta',
    season: 'Oct – Apr',
    signature: 'Raja Ampat by phinisi',
    videoSrc: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/somewhere/indonesia.mp4',
    poster: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/somewhere/indonesia.jpg',
  },
  {
    id: 'france',
    index: '02',
    name: 'France',
    tagline: 'Where every village looks like a memory.',
    description:
      "Provence in summer is pure cinema — lavender fields at golden hour, hilltop villages, and the Côte d'Azur a short drive away. Paris is always Paris, but honestly, the countryside cheese, wine, and small bistros are what win you over.",
    capital: 'Paris',
    season: 'May – Sept',
    signature: 'Provence at golden hour',
    videoSrc: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/somewhere/france.mp4',
    poster: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/somewhere/france.jpg',
  },
  {
    id: 'iceland',
    index: '03',
    name: 'Iceland',
    tagline: 'A sky that writes in light.',
    description:
      'You go for the aurora and stay for everything else — glaciers, geothermal lagoons, black-sand beaches, and waterfalls around every bend of the Ring Road. Reykjavík is tiny, warm, and endlessly charming, especially under a winter sky.',
    capital: 'Reykjavík',
    season: 'Sept – Mar',
    signature: 'Aurora over a sleeping town',
    videoSrc: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/somewhere/iceland.mp4',
    poster: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/somewhere/iceland.jpg',
  },
  {
    id: 'egypt',
    index: '04',
    name: 'Egypt',
    tagline: 'Sand, stone, and five thousand years of gold.',
    description:
      "Standing at the foot of the Pyramids is something photos really can't prepare you for — five thousand years of history, right there. A Nile felucca at sunset, Luxor's temples, and the mezze at a Cairo rooftop café make the whole trip feel unreal.",
    capital: 'Cairo',
    season: 'Oct – Apr',
    signature: 'The Pyramids at noon',
    videoSrc: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/somewhere/egypt.mp4',
    poster: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/somewhere/egypt.jpg',
  },
]

export default function App() {
  return (
    <>
      <Nav />
      <div className="snap-container">
        <Landing />
        {DESTINATIONS.map((d) => (
          <DestinationSection key={d.id} {...d} />
        ))}
      </div>
    </>
  )
}
