import { useScrollAnimation } from '../hooks/useScrollAnimation'

const SERVICES = [
  {
    icon: '🔬',
    title: 'Veterinárne vyšetrenia',
    description:
      'Komplexné zdravotné vyšetrenia kapybár vrátane krvných testov, ultrazvuku a röntgenu. Naši špecializovaní veterinári majú dlhoročné skúsenosti s exotickými hlodavcami a zabezpečia preventívnu aj liečebnú starostlivosť na najvyššej úrovni.',
  },
  {
    icon: '🏠',
    title: 'Návrh výbehov a biotopov',
    description:
      'Navrhneme a pomôžeme Vám vybudovať ideálny výbeh pre kapybary — od vodných plôch cez vegetáciu až po úkryty. Každý projekt prispôsobíme klimatickým podmienkam a počtu chovaných jedincov tak, aby sa im darilo čo najlepšie.',
  },
  {
    icon: '📋',
    title: 'Legislatívne poradenstvo',
    description:
      'Poradíme Vám so všetkými právnymi aspektmi chovu kapybár na Slovensku aj v EÚ. Pomôžeme s registráciou, získaním potrebných povolení a dodržiavaním predpisov CITES. Legislatíva sa často mení a my Vás udržíme v obraze.',
  },
  {
    icon: '🍃',
    title: 'Výživové poradenstvo',
    description:
      'Zostavíme optimálny jedálniček pre Vaše kapybary na základe ich veku, zdravotného stavu a ročného obdobia. Kapybary sú bylinožravce so špecifickými nárokmi na vlákninu a vitamín C, a správna výživa je základom ich dlhovekosti.',
  },
  {
    icon: '🎓',
    title: 'Vzdelávacie programy',
    description:
      'Organizujeme prednášky, workshopy a exkurzie pre školy, zoologické záhrady a verejnosť. Naše programy sú interaktívne a prispôsobené rôznym vekovým skupinám. Vzdelávanie je kľúčom k ochrane týchto fascinujúcich zvierat.',
  },
  {
    icon: '🌎',
    title: 'Ochranárske projekty',
    description:
      'Aktívne sa podieľame na medzinárodných projektoch zameraných na ochranu kapybár a ich biotopov v Južnej Amerike. Spolupracujeme s organizáciami WWF a IUCN na zachovaní biodiverzity mokradí a riečnych ekosystémov.',
  },
]

export default function Services() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="sluzby" className="py-16 lg:py-24 bg-gray-950">
      <div ref={ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-in-up ${isVisible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Naše služby
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Ponúkame široké spektrum služieb pre chovateľov, zoologické záhrady
            a všetkých nadšencov kapybár. Každá služba je prispôsobená Vašim individuálnym potrebám.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="bg-gray-800/50 border border-transparent hover:border-blue-500 rounded-xl p-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-pointer"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
              <p className="text-base text-gray-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
