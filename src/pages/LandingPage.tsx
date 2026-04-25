import { useScrollToSection } from '../hooks/useScrollToSection';

export function LandingPage(): JSX.Element {
  const { scrollToSection } = useScrollToSection();

  const handleGetStarted = (): void => {
    scrollToSection('pricing');
  };

  const handleLearnMore = (): void => {
    scrollToSection('features');
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-amber-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(245,158,11,0.1),transparent_50%)]"></div>
        
        <div className="container-custom relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="animate-fade-in-up">
              <h1 className="text-display mb-6 gradient-text">
                Streamline Your Workflow
              </h1>
              <p className="text-body-large text-slate-600 mb-8 max-w-2xl mx-auto">
                TaskFlow Pro transforms how teams collaborate, prioritize, and deliver results. 
                Experience the future of intelligent task management.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button 
                  onClick={handleGetStarted}
                  className="bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-slate-800 transition-all duration-200 hover-lift shadow-lg"
                >
                  Get Started Free
                </button>
                <button 
                  onClick={handleLearnMore}
                  className="text-slate-700 px-8 py-4 rounded-xl font-semibold text-lg hover:text-slate-900 transition-colors duration-200 border border-slate-300 hover:border-slate-400"
                >
                  Learn More
                </button>
              </div>
            </div>
            
            <div className="mt-16 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-3xl mx-auto border border-slate-200">
                <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-slate-300 rounded-full mx-auto mb-4 animate-pulse-slow"></div>
                    <p className="text-slate-500 font-medium">Product Demo Coming Soon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="mb-6">Powerful Features for Modern Teams</h2>
            <p className="text-body-large text-slate-600 max-w-2xl mx-auto">
              Everything you need to manage projects, collaborate effectively, and deliver exceptional results.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Smart Prioritization',
                description: 'AI-powered task ranking helps you focus on what matters most.',
                icon: '🎯'
              },
              {
                title: 'Real-time Collaboration',
                description: 'Work together seamlessly with live updates and instant notifications.',
                icon: '🤝'
              },
              {
                title: 'Advanced Analytics',
                description: 'Gain insights into team performance and project progress.',
                icon: '📊'
              },
              {
                title: 'Custom Workflows',
                description: 'Adapt TaskFlow Pro to match your unique processes and requirements.',
                icon: '⚙️'
              },
              {
                title: 'Secure & Reliable',
                description: 'Enterprise-grade security with 99.9% uptime guarantee.',
                icon: '🔒'
              },
              {
                title: 'Mobile Ready',
                description: 'Stay productive on any device with our responsive design.',
                icon: '📱'
              }
            ].map((feature, index) => (
              <div 
                key={feature.title}
                className="bg-slate-50 rounded-xl p-6 hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-slate-900">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="mb-6">Simple, Transparent Pricing</h2>
            <p className="text-body-large text-slate-600 max-w-2xl mx-auto">
              Choose the plan that fits your team size and needs. All plans include our core features.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Starter',
                price: '$9',
                period: 'per user/month',
                description: 'Perfect for small teams getting started',
                features: ['Up to 10 users', 'Basic workflows', 'Email support', '5GB storage'],
                highlighted: false
              },
              {
                name: 'Professional',
                price: '$19',
                period: 'per user/month',
                description: 'Advanced features for growing teams',
                features: ['Up to 50 users', 'Custom workflows', 'Priority support', '50GB storage', 'Advanced analytics'],
                highlighted: true
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: 'contact us',
                description: 'Tailored solutions for large organizations',
                features: ['Unlimited users', 'Custom integrations', 'Dedicated support', 'Unlimited storage', 'SLA guarantee'],
                highlighted: false
              }
            ].map((plan) => (
              <div 
                key={plan.name}
                className={`bg-white rounded-xl p-8 border-2 transition-all duration-200 hover-lift ${
                  plan.highlighted 
                    ? 'border-amber-400 shadow-xl scale-105' 
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                {plan.highlighted && (
                  <div className="bg-amber-400 text-slate-900 text-sm font-semibold px-3 py-1 rounded-full inline-block mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                  <span className="text-slate-600 ml-2">{plan.period}</span>
                </div>
                <p className="text-slate-600 mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <span className="text-green-500 mr-3">✓</span>
                      <span className="text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors duration-200 ${
                    plan.highlighted
                      ? 'bg-slate-900 text-white hover:bg-slate-800'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Start Free Trial'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="section-padding bg-slate-900 text-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-white mb-6">Ready to Transform Your Workflow?</h2>
            <p className="text-slate-300 text-body-large mb-8">
              Join thousands of teams who have already streamlined their processes with TaskFlow Pro. 
              Start your free trial today and experience the difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-amber-500 text-slate-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-amber-400 transition-colors duration-200 hover-lift">
                Start Free Trial
              </button>
              <button className="text-white px-8 py-4 rounded-xl font-semibold text-lg hover:text-amber-400 transition-colors duration-200 border border-slate-700 hover:border-amber-400">
                Schedule Demo
              </button>
            </div>
            <p className="text-slate-400 text-sm mt-6">
              No credit card required • 14-day free trial • Cancel anytime
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}