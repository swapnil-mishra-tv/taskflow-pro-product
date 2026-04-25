import { Hero } from '../components/Hero';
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

      {/* Features Section */}
      <section id="features" className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              Powerful Analytics Features
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Data-Driven Project Management
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Get deep insights into your team's performance with advanced analytics, 
              predictive modeling, and real-time monitoring designed specifically for engineering teams.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Velocity Analytics',
                description: 'Track team velocity trends, identify patterns, and predict future sprint capacity with machine learning algorithms.',
                icon: '📈',
                color: 'blue'
              },
              {
                title: 'Bottleneck Detection',
                description: 'Automatically identify workflow bottlenecks and receive actionable recommendations to optimize team efficiency.',
                icon: '🔍',
                color: 'amber'
              },
              {
                title: 'Predictive Insights',
                description: 'Forecast project completion dates, resource needs, and potential risks using historical data and AI models.',
                icon: '🔮',
                color: 'purple'
              },
              {
                title: 'Custom Metrics',
                description: 'Define and track custom KPIs that matter to your team, with flexible dashboards and automated reporting.',
                icon: '📊',
                color: 'green'
              },
              {
                title: 'Real-time Monitoring',
                description: 'Monitor project health in real-time with live dashboards, alerts, and automated status updates.',
                icon: '⚡',
                color: 'red'
              },
              {
                title: 'Team Performance',
                description: 'Analyze individual and team performance with detailed reports, burndown charts, and productivity metrics.',
                icon: '👥',
                color: 'indigo'
              }
            ].map((feature, index) => (
              <div 
                key={feature.title}
                className="group bg-slate-50 rounded-2xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-slate-200"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`text-4xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-900 group-hover:text-blue-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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

      {/* Pricing Section */}
      <section id="pricing" className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Simple Pricing
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Choose Your Plan
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Start with our free trial and scale as your team grows. All plans include our core analytics features.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: 'Starter',
                price: '$29',
                period: 'per team/month',
                description: 'Perfect for small engineering teams',
                features: [
                  'Up to 10 team members',
                  'Basic analytics dashboard',
                  'Sprint tracking',
                  'Email support',
                  '30-day data retention'
                ],
                highlighted: false,
                cta: 'Start Free Trial'
              },
              {
                name: 'Professional',
                price: '$79',
                period: 'per team/month',
                description: 'Advanced analytics for growing teams',
                features: [
                  'Up to 50 team members',
                  'Advanced analytics & insights',
                  'Predictive modeling',
                  'Custom metrics & dashboards',
                  'Priority support',
                  '1-year data retention',
                  'API access'
                ],
                highlighted: true,
                cta: 'Start Free Trial'
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: 'contact sales',
                description: 'Tailored solutions for large organizations',
                features: [
                  'Unlimited team members',
                  'Custom integrations',
                  'Advanced security & compliance',
                  'Dedicated customer success',
                  'Custom training & onboarding',
                  'Unlimited data retention',
                  'SLA guarantee'
                ],
                highlighted: false,
                cta: 'Contact Sales'
              }
            ].map((plan) => (
              <div 
                key={plan.name}
                className={`bg-white rounded-3xl p-8 border-2 transition-all duration-300 hover:shadow-xl ${
                  plan.highlighted 
                    ? 'border-blue-500 shadow-xl scale-105 relative' 
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-blue-500 text-white text-sm font-semibold px-6 py-2 rounded-full">
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-5xl font-bold text-slate-900">{plan.price}</span>
                    {plan.price !== 'Custom' && <span className="text-slate-600 ml-2">{plan.period}</span>}
                  </div>
                  <p className="text-slate-600">{plan.description}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                        <span className="text-green-600 text-sm">✓</span>
                      </div>
                      <span className="text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 ${
                    plan.highlighted
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-slate-600 mb-4">All plans include a 14-day free trial • No credit card required</p>
            <div className="flex items-center justify-center space-x-8 text-sm text-slate-500">
              <span className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                99.9% Uptime SLA
              </span>
              <span className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                SOC 2 Compliant
              </span>
              <span className="flex items-center">
                <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                24/7 Support
              </span>
            </div>
          </div>
        </div>
      </section>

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