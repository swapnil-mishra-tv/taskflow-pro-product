import { Hero } from '../components/Hero';
import { Features } from '../components/Features';
import { Pricing } from '../components/Pricing';
import { SocialProof } from '../components/SocialProof';
import { useScrollToSection } from '../hooks/useScrollToSection';

export function LandingPage(): JSX.Element {
  const { scrollToSection } = useScrollToSection();

  const handleStartTrial = (): void => {
    // In a real app, this would navigate to signup or open a modal
    scrollToSection('pricing');
  };

  const handleWatchDemo = (): void => {
    // In a real app, this would open a demo video or navigate to demo page
    scrollToSection('features');
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <Hero 
        onPrimaryCTA={handleStartTrial}
        onSecondaryCTA={handleWatchDemo}
      />

      {/* Advanced Analytics Features Section */}
      <Features />

      {/* Analytics Dashboard Preview */}
      <section className="section-padding bg-slate-900 text-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              See Your Team's Performance at a Glance
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Our analytics dashboard provides engineering managers with the insights they need 
              to make data-driven decisions and optimize team productivity.
            </p>
          </div>

          <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700">
            <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl flex items-center justify-center border border-slate-600 relative overflow-hidden">
              {/* Simulated dashboard with more detail */}
              <div className="absolute inset-6 grid grid-cols-4 gap-4">
                <div className="col-span-2 bg-slate-600/50 rounded-lg p-4">
                  <div className="h-3 bg-blue-400 rounded mb-3"></div>
                  <div className="space-y-2">
                    <div className="h-2 bg-slate-400 rounded w-3/4"></div>
                    <div className="h-2 bg-slate-400 rounded w-1/2"></div>
                    <div className="h-2 bg-slate-400 rounded w-2/3"></div>
                  </div>
                </div>
                <div className="bg-slate-600/50 rounded-lg p-4">
                  <div className="h-3 bg-green-400 rounded mb-3"></div>
                  <div className="h-8 bg-green-300 rounded"></div>
                </div>
                <div className="bg-slate-600/50 rounded-lg p-4">
                  <div className="h-3 bg-amber-400 rounded mb-3"></div>
                  <div className="h-8 bg-amber-300 rounded"></div>
                </div>
                <div className="col-span-4 bg-slate-600/50 rounded-lg p-4">
                  <div className="h-3 bg-purple-400 rounded mb-3"></div>
                  <div className="flex space-x-2">
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className="flex-1 bg-purple-300 rounded" style={{ height: `${Math.random() * 40 + 20}px` }}></div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white/10 rounded-full mx-auto mb-4 flex items-center justify-center backdrop-blur-sm">
                    <span className="text-3xl">📊</span>
                  </div>
                  <p className="text-white font-semibold text-lg">Live Analytics Dashboard</p>
                  <p className="text-slate-300">Real-time team performance metrics</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Pricing Section */}
      <Pricing />

      {/* Social Proof Section */}
      <SocialProof />

      {/* Final CTA Section */}
      <section className="section-padding bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.3),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(147,51,234,0.2),transparent_50%)]"></div>
        
        <div className="container-custom relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Ready to Transform Your Team's Productivity?
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Join hundreds of engineering teams who have already improved their delivery speed 
              and team satisfaction with TaskFlow Pro's analytics-driven approach.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <button className="bg-white text-slate-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-slate-100 transition-all duration-300 shadow-lg hover:shadow-xl">
                Start Your Free Trial
              </button>
              <button className="text-white px-8 py-4 rounded-xl font-semibold text-lg hover:text-blue-300 transition-colors duration-300 border border-slate-600 hover:border-blue-400">
                Schedule a Demo
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-2">40%</div>
                <div className="text-slate-300">Faster Delivery</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-400 mb-2">25%</div>
                <div className="text-slate-300">Reduced Bottlenecks</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">90%</div>
                <div className="text-slate-300">Team Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}