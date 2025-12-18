import React, { useState, useEffect } from 'react';
import { BenefitCard } from './components/BenefitCard';
import {
  Cpu,
  Target,
  TrendingUp,
  ShieldCheck,
  Zap,
  Users,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  Brain,
  Rocket
} from 'lucide-react';

const App: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [count, setCount] = useState(0);

  // Animated counter effect
  useEffect(() => {
    const target = 2500;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email) || isSubmitting) return;

    setIsSubmitting(true);

    try {
      const webhookUrl = `https://businessdataprofessional.app.n8n.cloud/webhook-test/cfa29f91-59b3-42a4-9671-426d75f1df86?email=${encodeURIComponent(email)}`;
      await fetch(webhookUrl);

      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    } catch (error) {
      console.error('Webhook error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden relative">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-fuchsia-900/20 blur-[120px]" />
        <div className="absolute top-[40%] left-[30%] w-[30%] h-[30%] rounded-full bg-cyan-900/10 blur-[100px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 w-full px-6 py-6 max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center">
             <Cpu className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">TechAI<span className="text-indigo-400">Manager</span></span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
          <a href="#benefits" className="hover:text-white transition-colors">Vorteile</a>
          <a href="#community" className="hover:text-white transition-colors">Community</a>
        </div>
        
        <div className="hidden md:block">
           <a href="#subscribe" className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600/80 to-violet-600/80 hover:from-indigo-500 hover:to-violet-500 border border-indigo-500/30 transition-all text-sm font-medium hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/20">
             Anmelden
           </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-slate-300">
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-slate-950/95 backdrop-blur-lg pt-24 px-6 md:hidden">
          <div className="flex flex-col gap-6 text-xl text-center">
            <a href="#benefits" onClick={() => setIsMenuOpen(false)}>Vorteile</a>
            <a href="#community" onClick={() => setIsMenuOpen(false)}>Community</a>
            <button
              onClick={() => {
                setIsMenuOpen(false);
                document.getElementById('subscribe')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="mt-6 btn-shine animate-pulse-glow bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 mx-auto"
            >
              Kostenlos abonnieren
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative z-10 pt-20 pb-32 px-6">
        {/* Floating Icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-[10%] animate-float opacity-20">
            <Brain className="w-16 h-16 text-indigo-400" />
          </div>
          <div className="absolute top-40 right-[15%] animate-float-delayed opacity-20">
            <Sparkles className="w-12 h-12 text-fuchsia-400" />
          </div>
          <div className="absolute bottom-20 left-[20%] animate-float-slow opacity-20">
            <Rocket className="w-14 h-14 text-cyan-400" />
          </div>
          <div className="absolute top-32 right-[8%] animate-float opacity-15">
            <Cpu className="w-10 h-10 text-violet-400" />
          </div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold tracking-wide uppercase mb-8">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            Exklusiv für Technische KI-Manager
          </div>
          
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-indigo-200">
            Führe die KI-Revolution <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-cyan-400 animate-gradient">mit technischer Weitsicht</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Bleib relevant. Wir kuratieren die entscheidenden technischen Durchbrüche, Architektur-Trends und Management-Strategien – direkt in deine Inbox. Kein Hype, nur Substanz.
          </p>

          <form onSubmit={handleSubscribe} id="subscribe" className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="deine@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white/10 text-white placeholder-slate-500 transition-all duration-300"
              required
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-shine animate-pulse-glow bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-70 disabled:cursor-not-allowed text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-indigo-900/20 transition-all transform hover:scale-105 disabled:hover:scale-100 flex items-center gap-2 justify-center"
            >
              {isSubmitting ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Wird gesendet...
                </>
              ) : subscribed ? (
                'Check deine E-Mail!'
              ) : (
                <>
                  Kostenlos abonnieren
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
          <p className="mt-4 text-sm text-slate-500">
            Bereits über <span className="counter font-bold text-indigo-400">{count.toLocaleString('de-DE')}+</span> Absolventen dabei. Jederzeit kündbar.
          </p>
        </div>
      </header>

      {/* Value Proposition Grid */}
      <section id="benefits" className="relative z-10 py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Warum TechAI Manager Insider?</h2>
            <p className="text-slate-400">Deine Value Proposition für nachhaltigen Karriereerfolg.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <BenefitCard 
              title="Technische Tiefe"
              description="Wir kratzen nicht an der Oberfläche. Erhalte Analysen zu Modell-Architekturen, Fine-Tuning Strategien und Deployment-Patterns."
              icon={<Cpu className="w-6 h-6" />}
              gradient="from-blue-500 to-cyan-400"
            />
            <BenefitCard 
              title="Strategischer Vorsprung"
              description="Verstehe nicht nur das 'Wie', sondern das 'Warum'. Entscheide fundiert über Buy vs. Build und ROI von KI-Initiativen."
              icon={<Target className="w-6 h-6" />}
              gradient="from-fuchsia-500 to-pink-400"
            />
            <BenefitCard 
              title="Markt & Compliance"
              description="Updates zu EU AI Act, Data Privacy und ethischen Frameworks, die deine Projekte rechtssicher machen."
              icon={<ShieldCheck className="w-6 h-6" />}
              gradient="from-emerald-500 to-green-400"
            />
            <BenefitCard 
              title="Kuratierte Effizienz"
              description="Spare wöchentlich 10+ Stunden Recherche. Wir filtern das Rauschen und liefern nur relevante technische Signale."
              icon={<Zap className="w-6 h-6" />}
              gradient="from-yellow-500 to-orange-400"
            />
            <BenefitCard 
              title="Praxis-Use-Cases"
              description="Echte Fallstudien aus der Industrie. Was funktioniert in Produktion, was ist nur Forschung?"
              icon={<TrendingUp className="w-6 h-6" />}
              gradient="from-indigo-500 to-violet-400"
            />
            <BenefitCard 
              title="Exklusives Netzwerk"
              description="Zugang zu Community-Events und Austausch mit anderen Technischen KI-Managern auf Augenhöhe."
              icon={<Users className="w-6 h-6" />}
              gradient="from-red-500 to-rose-400"
            />
          </div>

          {/* CTA after Benefits */}
          <div className="mt-16 text-center">
            <a
              href="#subscribe"
              className="btn-shine inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-indigo-900/20 transition-all transform hover:scale-105 hover:shadow-indigo-500/30"
            >
              Jetzt Insider-Zugang sichern
              <ArrowRight className="w-5 h-5" />
            </a>
            <p className="mt-4 text-sm text-slate-500">30 Sekunden Anmeldung. Kein Spam.</p>
          </div>
        </div>
      </section>

      {/* Social Proof / Trust */}
      <section id="community" className="relative z-10 py-24 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Vertraut von Experten aus Top-Unternehmen</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div className="testimonial-card bg-white/5 p-8 rounded-2xl border border-white/5 cursor-default">
              <div className="flex gap-1 mb-4 text-yellow-500">
                {[1,2,3,4,5].map(i => <span key={i} className="star inline-block">★</span>)}
              </div>
              <p className="text-slate-300 italic mb-6">
                "Der einzige Newsletter, der die Brücke zwischen tiefem technischen Verständnis und Management-Realität schlägt. Für mich als CTO unverzichtbar."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center font-bold text-lg shadow-lg">S</div>
                <div>
                  <div className="font-bold">Sarah K.</div>
                  <div className="text-sm text-slate-500">Head of AI, TechCorp GmbH</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card bg-white/5 p-8 rounded-2xl border border-white/5 cursor-default">
              <div className="flex gap-1 mb-4 text-yellow-500">
                {[1,2,3,4,5].map(i => <span key={i} className="star inline-block">★</span>)}
              </div>
              <p className="text-slate-300 italic mb-6">
                "Nach dem Kurs dachte ich, ich verliere den Anschluss. Dieser Newsletter ist mein wöchentliches Update, um technisch auf der Höhe zu bleiben."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center font-bold text-lg shadow-lg">M</div>
                <div>
                  <div className="font-bold">Michael R.</div>
                  <div className="text-sm text-slate-500">Technical Product Owner</div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA after Testimonials */}
          <div className="mt-16">
            <a
              href="#subscribe"
              className="btn-shine animate-pulse-glow inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg transition-all transform hover:scale-105"
            >
              Kostenlos abonnieren
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-white/10 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-slate-500" />
            <span className="font-bold text-slate-500">TechAI Manager Insider</span>
          </div>
          
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Impressum</a>
            <a href="#" className="hover:text-white transition-colors">Datenschutz</a>
            <a href="#" className="hover:text-white transition-colors">Kontakt</a>
          </div>

          <div className="text-sm text-slate-600">
            © {new Date().getFullYear()} Alle Rechte vorbehalten.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
