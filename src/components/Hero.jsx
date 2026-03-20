import { useScrollAnimation, useAnimatedCounter } from '../hooks/useScrollAnimation'

const STATS = [
  { target: 120, suffix: '+', label: 'druhov hlodavcov' },
  { target: 80, suffix: ' kg', label: 'maximálna hmotnosť' },
  { target: 15, suffix: '+', label: 'rokov skúseností' },
  { target: 500, suffix: '+', label: 'spokojných klientov' },
]

export default function Hero() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="domov" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/1040416/pexels-photo-1040416.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Detailný portrét odpočívajúcej kapybary v prírodnom prostredí"
          className="object-cover w-full h-full"
          loading="eager"
          onError={(e) => {
            e.target.onerror = null
            e.target.style.display = 'none'
            e.target.parentElement.classList.add('bg-gradient-to-br', 'from-blue-600', 'to-purple-700')
            e.target.parentElement.innerHTML = '<span class="text-4xl flex items-center justify-center w-full h-full">📷</span>'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/70 via-gray-950/50 to-gray-950" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
        <h1
          className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Fascinujúci svet kapybár
          </span>
        </h1>

        <p className="text-xl md:text-2xl max-w-2xl mx-auto text-gray-300 mb-8">
          Objavte najväčšie hlodavce na svete. Poskytujeme odborné poradenstvo v oblasti chovu,
          starostlivosti a ochrany kapybár už viac ako 15 rokov.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href="#sluzby"
            className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900"
          >
            Požiadať o konzultáciu
          </a>
          <a
            href="#o-kapybarach"
            className="border border-gray-500 hover:border-white text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900"
          >
            Zistiť viac
          </a>
        </div>

        <div ref={ref} className="flex flex-wrap justify-center gap-8 md:gap-16">
          {STATS.map((stat) => (
            <StatItem key={stat.label} stat={stat} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}

function StatItem({ stat, isVisible }) {
  const count = useAnimatedCounter(stat.target, 2000, isVisible)

  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-white">
        {count}{stat.suffix}
      </div>
      <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
    </div>
  )
}
