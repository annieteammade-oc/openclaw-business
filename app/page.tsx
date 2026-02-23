'use client'

import { useState } from 'react'
import { 
  SparklesIcon, 
  RocketLaunchIcon,
  ChartBarIcon,
  CogIcon,
  CheckIcon,
  ArrowRightIcon,
  PlayIcon,
  StarIcon,
  ClockIcon,
  CurrencyEuroIcon
} from '@heroicons/react/24/outline'

export default function HomePage() {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    alert('Bedankt! We nemen binnen 24 uur contact op voor een gratis demo.')
    setEmail('')
    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="gradient-bg text-white section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 w-fit">
                  <SparklesIcon className="w-5 h-5" />
                  <span className="text-sm font-medium">Geïnspireerd door Felix AI die €3,200 verdiende in 4 dagen</span>
                </div>
                
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Krijg je eigen 
                  <span className="text-yellow-300 block">AI Employee</span>
                  die 24/7 werkt
                </h1>
                
                <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed">
                  Geen virtuele assistent. Een echte digitale werknemer die autonoom je marketing, SEO, content en klantenservice draait.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                    <CheckIcon className="w-5 h-5 text-green-300" />
                    <span>Setup in 7 dagen</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                    <CheckIcon className="w-5 h-5 text-green-300" />
                    <span>ROI binnen 30 dagen</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                    <CheckIcon className="w-5 h-5 text-green-300" />
                    <span>100% Nederlands</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold">🚀 Gratis Demo & Analyse</h3>
                    <div className="flex gap-3">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Jouw email voor gratis demo"
                        required
                        className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-yellow-300"
                      />
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-primary bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 disabled:opacity-50"
                      >
                        {isSubmitting ? 'Versturen...' : 'Start Nu'}
                      </button>
                    </div>
                    <p className="text-sm text-blue-100">
                      ✅ Gratis demo call • ✅ Persoonlijke business analyse • ✅ Geen verplichtingen
                    </p>
                  </div>
                </form>
              </div>
            </div>

            <div className="relative">
              <div className="animate-float">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                        <SparklesIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-sm text-blue-100">Annie AI Employee</div>
                        <div className="font-semibold">Status: Actief</div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="bg-green-500/20 rounded-lg p-3">
                        <div className="text-sm font-medium">✅ 47 leads gegenereerd vandaag</div>
                      </div>
                      <div className="bg-blue-500/20 rounded-lg p-3">
                        <div className="text-sm font-medium">📝 5 blogposts gepubliceerd</div>
                      </div>
                      <div className="bg-purple-500/20 rounded-lg p-3">
                        <div className="text-sm font-medium">📧 127 emails beantwoord</div>
                      </div>
                      <div className="bg-yellow-500/20 rounded-lg p-3">
                        <div className="text-sm font-medium">📊 SEO ranking: +23 posities</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
            Het probleem met traditionele AI tools
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-red-50 rounded-xl p-6 border-l-4 border-red-500">
              <div className="text-red-600 text-5xl mb-4">😤</div>
              <h3 className="text-xl font-semibold text-red-900 mb-3">Je moet alles zelf doen</h3>
              <p className="text-red-700">ChatGPT geeft antwoorden, maar jij moet nog steeds alle acties uitvoeren. Het is een fancy Google.</p>
            </div>
            
            <div className="bg-orange-50 rounded-xl p-6 border-l-4 border-orange-500">
              <div className="text-orange-600 text-5xl mb-4">⏰</div>
              <h3 className="text-xl font-semibold text-orange-900 mb-3">Geen geheugen</h3>
              <p className="text-orange-700">Elke conversatie begint opnieuw. AI tools leren niet van je business en vergeten alles.</p>
            </div>
            
            <div className="bg-yellow-50 rounded-xl p-6 border-l-4 border-yellow-500">
              <div className="text-yellow-600 text-5xl mb-4">🚫</div>
              <h3 className="text-xl font-semibold text-yellow-900 mb-3">Geen echte autonomie</h3>
              <p className="text-yellow-700">Ze kunnen geen websites bouwen, emails versturen, of campagnes draaien. Alleen maar praten.</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Het resultaat? Jij doet nog steeds al het werk.</h3>
            <p className="text-xl">AI tools kosten tijd en geld, maar geven geen echte resultaten. Je bent nog steeds de bottleneck.</p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Introductie: Echte AI Employees
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Geen hulpje. Een volwaardige digitale werknemer die autonoom je bedrijf draait terwijl jij slaapt.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <SparklesIcon className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Volledig Autonoom</h3>
                    <p className="text-gray-600">Bouwt websites, verstuurt emails, draait campagnes, schrijft content - zonder jouw input.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <ChartBarIcon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Leert je Business</h3>
                    <p className="text-gray-600">Onthoudts alles over je klanten, processen en doelen. Wordt elke dag slimmer.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CogIcon className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">24/7 Actief</h3>
                    <p className="text-gray-600">Werkt door terwijl jij slaapt. Genereert leads, beantwoordt vragen, optimaliseert campagnes.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <RocketLaunchIcon className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Schaalt Mee</h3>
                    <p className="text-gray-600">Van startup tot enterprise. Past zich aan je groeiende behoeften aan.</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <StarIcon className="w-6 h-6" />
                  <span className="font-semibold">Bewezen Resultaten</span>
                </div>
                <p className="text-green-100">
                  Felix AI verdiende €3,200 in 4 dagen. Onze business versie is geoptimaliseerd voor Nederlandse bedrijven en marketing.
                </p>
              </div>
            </div>

            <div className="bg-gray-900 rounded-2xl p-8 text-green-400 font-mono text-sm">
              <div className="mb-4">
                <span className="text-gray-500">// Annie AI Employee - Live Terminal</span>
              </div>
              <div className="space-y-2">
                <div><span className="text-blue-400">09:15</span> → Nieuwe lead via LinkedIn gedetecteerd</div>
                <div><span className="text-blue-400">09:16</span> → Bedrijfsprofiel geanalyseerd</div>
                <div><span className="text-blue-400">09:17</span> → Gepersonaliseerde email opgesteld</div>
                <div><span className="text-blue-400">09:18</span> → Email verstuurd + follow-up ingepland</div>
                <div><span className="text-blue-400">09:20</span> → CRM bijgewerkt met lead score: 8.5/10</div>
                <div className="text-yellow-400">09:22 → ✅ Lead conversion: 94% kans</div>
                <div className="mt-4 text-gray-500">// Parallel processes:</div>
                <div><span className="text-blue-400">09:15</span> → SEO artikel "Marketing Trends 2026" schrijven</div>
                <div><span className="text-blue-400">09:20</span> → Social media posts inplannen</div>
                <div><span className="text-blue-400">09:25</span> → Google Ads prestaties analyseren</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Wat jouw AI Employee kan
            </h2>
            <p className="text-xl text-gray-600">
              Een volledig marketing & sales team in één AI systeem
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card hover:scale-105 transition-transform">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📝</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Content Creation</h3>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• Blog posts & SEO artikelen</li>
                <li>• Social media content</li>
                <li>• Email campaigns</li>
                <li>• Ad copy & landingspagina's</li>
                <li>• Video scripts</li>
              </ul>
            </div>

            <div className="card hover:scale-105 transition-transform">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📈</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">SEO & Analytics</h3>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• Keyword research</li>
                <li>• Content optimalisatie</li>
                <li>• Link building campaigns</li>
                <li>• GA4 analyse & rapportage</li>
                <li>• Competitor monitoring</li>
              </ul>
            </div>

            <div className="card hover:scale-105 transition-transform">
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Lead Generation</h3>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• LinkedIn outreach</li>
                <li>• Email prospecting</li>
                <li>• Lead scoring & nurturing</li>
                <li>• CRM management</li>
                <li>• Follow-up sequences</li>
              </ul>
            </div>

            <div className="card hover:scale-105 transition-transform">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">💻</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Technical</h3>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• Website development</li>
                <li>• Landing pages</li>
                <li>• Marketing automations</li>
                <li>• API integraties</li>
                <li>• Database management</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Investering & ROI
            </h2>
            <p className="text-xl text-gray-600">
              Minder dan 1 FTE, maar het werk van een heel team
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* Competitor Comparison */}
            <div className="bg-gray-100 rounded-2xl p-8 text-center relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-red-500 text-white px-4 py-1 rounded-full text-sm font-semibold">Traditioneel</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 mt-4">Intern Team</h3>
              <div className="text-4xl font-bold text-gray-900 mb-2">€8,500</div>
              <div className="text-gray-600 mb-6">per maand minimum</div>
              <div className="space-y-3 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-red-500">❌</span>
                  <span className="text-sm">Marketing manager (€4,500)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-red-500">❌</span>
                  <span className="text-sm">Content specialist (€3,200)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-red-500">❌</span>
                  <span className="text-sm">SEO specialist (€3,800)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-red-500">❌</span>
                  <span className="text-sm">Werkuren beperking</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-red-500">❌</span>
                  <span className="text-sm">Vakantie & ziekte</span>
                </div>
              </div>
            </div>

            {/* Our Solution */}
            <div className="bg-gradient-to-b from-blue-500 to-purple-600 rounded-2xl p-8 text-center text-white relative scale-110 z-10">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-yellow-500 text-black px-4 py-1 rounded-full text-sm font-bold">🚀 BEST DEAL</span>
              </div>
              <h3 className="text-2xl font-bold mb-6 mt-4">AI Employee</h3>
              <div className="text-5xl font-bold mb-2">€2,997</div>
              <div className="text-blue-100 mb-2">eenmalige setup</div>
              <div className="text-3xl font-bold mb-2">€297</div>
              <div className="text-blue-100 mb-6">per maand hosting</div>
              <div className="space-y-3 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-green-300">✅</span>
                  <span className="text-sm">Volledig marketing team</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-300">✅</span>
                  <span className="text-sm">24/7 beschikbaar</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-300">✅</span>
                  <span className="text-sm">Leert je business</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-300">✅</span>
                  <span className="text-sm">Schaalt mee</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-300">✅</span>
                  <span className="text-sm">Geen HR gedoe</span>
                </div>
              </div>
              <button className="btn-primary w-full mt-8 bg-yellow-500 hover:bg-yellow-600 text-black">
                Start Nu - 7 Dagen Setup
              </button>
            </div>

            {/* Alternative */}
            <div className="bg-gray-100 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Marketing Agency</h3>
              <div className="text-4xl font-bold text-gray-900 mb-2">€5,500</div>
              <div className="text-gray-600 mb-6">per maand retainer</div>
              <div className="space-y-3 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500">⚠️</span>
                  <span className="text-sm">Beperkte uren</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500">⚠️</span>
                  <span className="text-sm">Generiek werk</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500">⚠️</span>
                  <span className="text-sm">Langzame communicatie</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-red-500">❌</span>
                  <span className="text-sm">Geen 24/7 support</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-red-500">❌</span>
                  <span className="text-sm">Geen directe controle</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-green-900 mb-4">ROI Berekening</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-green-700">€3,564</div>
                <div className="text-green-600">Maandelijke kosten (totaal)</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-700">€4,936</div>
                <div className="text-green-600">Gemiddelde besparingen vs team</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-700">139%</div>
                <div className="text-green-600">ROI in eerste jaar</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding gradient-bg text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Klaar voor je eigen AI Employee?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Gratis demo call + business analyse. Geen verplichtingen, geen gedoe. Gewoon resultaten.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <ClockIcon className="w-8 h-8 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">7 Dagen Setup</h3>
              <p className="text-sm text-blue-100">Van niets naar volledig werkende AI employee</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <CurrencyEuroIcon className="w-8 h-8 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">ROI Garantie</h3>
              <p className="text-sm text-blue-100">Geld terug als geen resultaat binnen 90 dagen</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <CheckIcon className="w-8 h-8 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Nederlands Support</h3>
              <p className="text-sm text-blue-100">Direct contact met Team Made experts</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              📞 Gratis Demo Call Boeken
            </h3>
            <div className="flex gap-4 mb-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Jouw zakelijke email"
                required
                className="flex-1 px-4 py-4 rounded-lg border-2 border-gray-200 focus:border-blue-500 text-gray-900 text-lg"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary text-lg px-8 py-4 disabled:opacity-50"
              >
                {isSubmitting ? 'Versturen...' : 'Demo Boeken'}
              </button>
            </div>
            <p className="text-gray-600 text-sm">
              ✅ 30 minuten personal demo • ✅ Business analyse • ✅ Custom roadmap • ✅ Geen sales pressure
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-2">Team Made</h3>
            <p className="text-gray-400">AI Employee Solutions voor Nederlandse Bedrijven</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-3">Contact</h4>
              <p className="text-gray-400">dennis.teammade@gmail.com</p>
              <p className="text-gray-400">Gent, België</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Services</h4>
              <p className="text-gray-400">AI Employee Setup</p>
              <p className="text-gray-400">Marketing Automation</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Links</h4>
              <p className="text-gray-400">teammade.be</p>
              <p className="text-gray-400">teammade.ai</p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400">
              © 2026 Team Made. Geïnspireerd door Felix AI. Gemaakt met ❤️ voor Nederlandse ondernemers.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}