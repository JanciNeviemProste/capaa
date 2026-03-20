export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3
              className="text-xl font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              🦫 Capybary.sk
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Odborné poradenstvo v oblasti chovu, starostlivosti a ochrany kapybár.
              Pomáhame chovateľom, zoologickým záhradám a školám už viac ako 15 rokov.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Navigácia</h4>
            <ul className="space-y-2">
              <li>
                <a href="#domov" className="text-gray-400 hover:text-white transition-all duration-300 text-sm">
                  Domov
                </a>
              </li>
              <li>
                <a href="#o-kapybarach" className="text-gray-400 hover:text-white transition-all duration-300 text-sm">
                  O kapybarách
                </a>
              </li>
              <li>
                <a href="#sluzby" className="text-gray-400 hover:text-white transition-all duration-300 text-sm">
                  Služby
                </a>
              </li>
              <li>
                <a href="#referencie" className="text-gray-400 hover:text-white transition-all duration-300 text-sm">
                  Referencie
                </a>
              </li>
              <li>
                <a href="#kontakt" className="text-gray-400 hover:text-white transition-all duration-300 text-sm">
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Kontakt</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Dunajská 32, 811 08 Bratislava</li>
              <li>+421 902 345 678</li>
              <li>info@capybary.sk</li>
              <li>Po – Pi: 8:00 – 17:00</li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-800 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Capybary.sk. Všetky práva vyhradené.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white transition-all duration-300 text-sm">
              Ochrana súkromia
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-all duration-300 text-sm">
              Obchodné podmienky
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
