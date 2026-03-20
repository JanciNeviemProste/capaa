import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation()
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="kontakt" className="py-16 lg:py-24 bg-gray-950">
      <div ref={ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-in-up ${isVisible ? 'visible' : ''}`}>
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Napíšte nám
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Máte otázky o kapybarách alebo záujem o naše služby?
            Neváhajte nás kontaktovať — radi Vám poradíme.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-white mb-2">Správa odoslaná</h3>
                <p className="text-gray-400">
                  Ďakujeme za Vašu správu. Ozveme sa Vám do 24 hodín.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Meno a priezvisko *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full bg-gray-800 border border-gray-700 text-gray-100 px-4 py-3 rounded-lg transition-all duration-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    placeholder="Ján Novák"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full bg-gray-800 border border-gray-700 text-gray-100 px-4 py-3 rounded-lg transition-all duration-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    placeholder="jan.novak@email.sk"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                    Predmet
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full bg-gray-800 border border-gray-700 text-gray-100 px-4 py-3 rounded-lg transition-all duration-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    placeholder="Záujem o konzultáciu"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Správa *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full bg-gray-800 border border-gray-700 text-gray-100 px-4 py-3 rounded-lg transition-all duration-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-y"
                    placeholder="Vaša správa..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-500 hover:bg-blue-400 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900"
                >
                  Odoslať správu
                </button>
              </form>
            )}
          </div>

          <div className="space-y-8">
            <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Kontaktné údaje</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-blue-400 text-xl mt-1">📍</span>
                  <div>
                    <div className="font-semibold text-white">Adresa</div>
                    <div className="text-gray-400">Dunajská 32, 811 08 Bratislava</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-blue-400 text-xl mt-1">📞</span>
                  <div>
                    <div className="font-semibold text-white">Telefón</div>
                    <div className="text-gray-400">+421 902 345 678</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-blue-400 text-xl mt-1">✉️</span>
                  <div>
                    <div className="font-semibold text-white">E-mail</div>
                    <div className="text-gray-400">info@capybary.sk</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-blue-400 text-xl mt-1">🕐</span>
                  <div>
                    <div className="font-semibold text-white">Otváracie hodiny</div>
                    <div className="text-gray-400">Po – Pi: 8:00 – 17:00</div>
                    <div className="text-gray-400">So – Ne: Zatvorené</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-white mb-4">Certifikácie a členstvá</h3>
              <div className="flex flex-wrap gap-3">
                <span className="bg-blue-500/10 border border-blue-500/30 text-blue-400 px-4 py-2 rounded-lg text-sm font-medium">
                  🏅 ISO 9001 certifikovaný
                </span>
                <span className="bg-blue-500/10 border border-blue-500/30 text-blue-400 px-4 py-2 rounded-lg text-sm font-medium">
                  🌍 IUCN partner
                </span>
                <span className="bg-blue-500/10 border border-blue-500/30 text-blue-400 px-4 py-2 rounded-lg text-sm font-medium">
                  🎓 15+ rokov na trhu
                </span>
                <span className="bg-blue-500/10 border border-blue-500/30 text-blue-400 px-4 py-2 rounded-lg text-sm font-medium">
                  🐾 Člen Slovenskej zoologickej spoločnosti
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
