import { useScrollAnimation } from '../hooks/useScrollAnimation'

const TESTIMONIALS = [
  {
    quote:
      'Vďaka odborníkom z Capybary.sk sme úspešne vybudovali chovnú stanicu pre kapybary v našej zoologickej záhrade. Ich skúsenosti a ochota pomôcť boli neoceniteľné. Naše kapybary sú zdravé a spokojné.',
    name: 'Ing. Ján Novák',
    role: 'Riaditeľ, ZOO Bratislava',
    initials: 'JN',
    rating: 5,
  },
  {
    quote:
      'Ako chovateľka exotických zvierat som dlho hľadala spoľahlivého partnera pre veterinárnu starostlivosť o kapybary. Tím na Capybary.sk mi poskytol komplexné poradenstvo a pravidelnú starostlivosť, ktorá predčila moje očakávania.',
    name: 'Mgr. Zuzana Kováčová',
    role: 'Chovateľka exotických zvierat',
    initials: 'ZK',
    rating: 5,
  },
  {
    quote:
      'Prednáška o kapybarách, ktorú pre nás zorganizoval tím Capybary.sk, nadchla celú školu. Deti aj učitelia sa dozvedeli množstvo zaujímavostí. Určite budeme spolupracovať aj v budúcnosti na ďalších vzdelávacích aktivitách.',
    name: 'PhDr. Mária Tóthová',
    role: 'Riaditeľka ZŠ, Košice',
    initials: 'MT',
    rating: 5,
  },
  {
    quote:
      'Profesionálny prístup a hĺbka znalostí o kapybarách ma príjemne prekvapili. Konzultácia bola vecná, praktická a pomohla mi pripraviť ideálne podmienky pre chov. Vrelo odporúčam každému záujemcovi o tieto úžasné zvieratá.',
    name: 'Peter Varga',
    role: 'Súkromný chovateľ, Žilina',
    initials: 'PV',
    rating: 5,
  },
]

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="referencie" className="py-16 lg:py-24 bg-gray-900">
      <div ref={ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-in-up ${isVisible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Čo hovoria naši klienti
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Stovky spokojných chovateľov, zoologických záhrad a škôl nám dôverujú.
            Prečítajte si ich skúsenosti so spoluprácou.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-pointer"
            >
              <div className="text-blue-400 text-4xl mb-4">&ldquo;</div>
              <p className="text-gray-300 italic text-base leading-relaxed mb-6">
                {testimonial.quote}
              </p>
              <div className="text-yellow-400 text-sm mb-4">
                {'★'.repeat(testimonial.rating)}
              </div>
              <hr className="border-gray-700 mb-4" />
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-bold text-white text-sm">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
