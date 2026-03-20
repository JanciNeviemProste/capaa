import { useScrollAnimation } from '../hooks/useScrollAnimation'

const FEATURES = [
  {
    icon: '🌿',
    title: 'Prírodný biotop a prostredie',
    description:
      'Kapybary pochádzajú z Južnej Ameriky, kde žijú v blízkosti riek, jazier a močiarov. Tieto spoločenské zvieratá potrebujú prístup k vode na reguláciu telesnej teploty a na úkryt pred predátormi. Správne prostredie je kľúčové pre ich zdravie a pohodu.',
    image: 'https://images.pexels.com/photos/36504410/pexels-photo-36504410.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    imageAlt: 'Kapybara odpočívajúca na slnku vo svojom prirodzenom prostredí',
  },
  {
    icon: '🐾',
    title: 'Odborný chov a starostlivosť',
    description:
      'Náš tím veterinárov a zoológov Vám poskytne komplexné poradenstvo pri chove kapybár. Od výživy a denného režimu až po preventívne zdravotné prehliadky — zabezpečíme, aby sa Vašim kapybarám darilo čo najlepšie. Spolupracujeme s chovateľskými stanicami po celej Európe.',
    image: 'https://images.pexels.com/photos/6477263/pexels-photo-6477263.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    imageAlt: 'Detailná fotografia kapybary pri vode, zobrazujúca jej charakteristické črty',
  },
  {
    icon: '🏥',
    title: 'Veterinárna starostlivosť',
    description:
      'Poskytujeme špecializovanú veterinárnu starostlivosť zameranú na exotické hlodavce. Naši odborníci majú dlhoročné skúsenosti s liečbou a prevenciou chorôb kapybár. Pravidelné kontroly a očkovanie sú základom dlhého a zdravého života týchto výnimočných zvierat.',
    image: 'https://images.pexels.com/photos/36504447/pexels-photo-36504447.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    imageAlt: 'Dve kapybary v interakcii na trávnatom kopci',
  },
  {
    icon: '📚',
    title: 'Vzdelávanie a osveta',
    description:
      'Organizujeme prednášky, workshopy a exkurzie pre školy aj verejnosť. Naším cieľom je šíriť povedomie o kapybarách a ich úlohe v ekosystéme. Vzdelávanie je najlepší spôsob, ako chrániť tieto fascinujúce tvory pre budúce generácie.',
    image: 'https://images.pexels.com/photos/4315288/pexels-photo-4315288.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    imageAlt: 'Skupina kapybár pasúcich sa v parku v Brazílii počas slnečného dňa',
  },
  {
    icon: '🌍',
    title: 'Ochrana a zachovanie druhu',
    description:
      'Aktívne sa podieľame na projektoch ochrany kapybár a ich prirodzeného prostredia. Spolupracujeme s medzinárodnými organizáciami na zachovaní biodiverzity v Južnej Amerike. Časť výnosov z našich služieb smeruje priamo do ochranárskych programov.',
    image: 'https://images.pexels.com/photos/4720899/pexels-photo-4720899.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    imageAlt: 'Odpočívajúca kapybara v prirodzenom slnečnom svetle, pohľad zblízka',
  },
  {
    icon: '🤝',
    title: 'Poradenstvo pre chovateľov',
    description:
      'Pomáhame začínajúcim aj skúseným chovateľom s legislatívnymi požiadavkami, zabezpečením vhodných priestorov a výberom zdravých jedincov. Naše konzultácie sú prispôsobené individuálnym potrebám každého klienta a jeho kapybár.',
    image: 'https://images.pexels.com/photos/6359551/pexels-photo-6359551.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    imageAlt: 'Dve kapybary odpočívajúce na piesčitom teréne v prírode',
  },
]

export default function Features() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="o-kapybarach" className="py-16 lg:py-24 bg-gray-900">
      <div ref={ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-in-up ${isVisible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Všetko o kapybarách
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Kapybara (Hydrochoerus hydrochaeris) je najväčší žijúci hlodavec na svete.
            Dospelé jedince dosahujú hmotnosť až 80 kg a dĺžku vyše jedného metra.
            Objavte, čo všetko o nich viete — a čo ešte nie.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="bg-gray-800/50 border border-transparent hover:border-blue-500 rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-pointer group"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.imageAlt}
                  loading="lazy"
                  className="object-cover w-full h-full transition-all duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null
                    e.target.style.display = 'none'
                    e.target.parentElement.classList.add('bg-gradient-to-br', 'from-blue-600', 'to-purple-700')
                    e.target.parentElement.innerHTML = '<span class="text-4xl flex items-center justify-center w-full h-full">📷</span>'
                  }}
                />
              </div>
              <div className="p-6">
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-base text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
