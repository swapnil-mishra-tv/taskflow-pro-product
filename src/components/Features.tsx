import { useState, useEffect } from 'react';
import { AnalyticsFeature, FeatureSectionConfig, AnimationConfig } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { FeatureCard } from './FeatureCard';

interface FeaturesProps {
  className?: string;
}

export function Features({ className = '' }: FeaturesProps): JSX.Element {
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  const [sectionRef, { isIntersecting }] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '-50px',
    triggerOnce: true
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const sectionConfig: FeatureSectionConfig = {
    title: 'Advanced Analytics for Engineering Teams',
    subtitle: 'Data-Driven Insights',
    description: 'Transform your development workflow with powerful analytics that help you identify bottlenecks, predict delivery dates, and optimize team performance.',
    badge: {
      text: 'Analytics Features',
      variant: 'primary'
    },
    layout: 'grid-2',
    animation: {
      enabled: true,
      type: 'fadeInUp',
      duration: 600,
      delay: 0,
      easing: 'ease-out',
      trigger: 'scroll'
    } as AnimationConfig,
    background: {
      type: 'gradient',
      value: 'from-slate-50 via-white to-blue-50/30'
    }
  };

  const analyticsFeatures: AnalyticsFeature[] = [
    {
      id: 'velocity-tracking',
      title: 'Velocity Tracking & Forecasting',
      description: 'Monitor team velocity trends with machine learning-powered predictions. Get accurate sprint capacity forecasts and identify velocity patterns that impact delivery.',
      icon: '📈',
      category: 'velocity',
      benefits: [
        'Predict sprint capacity with 85% accuracy',
        'Identify velocity trends and patterns',
        'Optimize sprint planning with data',
        'Track velocity across multiple teams'
      ],
      metrics: [
        'Story Points per Sprint',
        'Velocity Trend Analysis',
        'Capacity Forecasting',
        'Team Comparison'
      ],
      visual: {
        type: 'chart',
        data: {
          datasets: [
            {
              label: 'Velocity Trend',
              data: [23, 28, 31, 27, 35, 38, 42, 39],
              color: '#3B82F6',
              type: 'line'
            }
          ],
          labels: ['Sprint 1', 'Sprint 2', 'Sprint 3', 'Sprint 4', 'Sprint 5', 'Sprint 6', 'Sprint 7', 'Sprint 8']
        },
        animated: true,
        interactive: true,
        colorScheme: 'blue',
        size: 'medium'
      },
      priority: 1,
      isNew: false
    },
    {
      id: 'bottleneck-detection',
      title: 'Automated Bottleneck Detection',
      description: 'AI-powered analysis identifies workflow bottlenecks in real-time. Get actionable recommendations to resolve blockers and optimize your development pipeline.',
      icon: '🔍',
      category: 'bottlenecks',
      benefits: [
        'Real-time bottleneck identification',
        'Automated workflow analysis',
        'Actionable optimization recommendations',
        'Historical bottleneck patterns'
      ],
      metrics: [
        'Cycle Time Analysis',
        'Queue Time Tracking',
        'Blocker Resolution Time',
        'Workflow Efficiency'
      ],
      visual: {
        type: 'heatmap',
        data: {
          heatmap: {
            rows: ['Code Review', 'Testing', 'Deployment', 'Planning'],
            columns: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
            values: [
              [2, 4, 3, 5, 2],
              [1, 3, 6, 4, 3],
              [3, 2, 4, 2, 1],
              [2, 3, 2, 3, 4]
            ],
            maxValue: 6
          }
        },
        animated: true,
        interactive: true,
        colorScheme: 'amber',
        size: 'medium'
      },
      priority: 2,
      isNew: true
    },
    {
      id: 'predictive-insights',
      title: 'Predictive Project Analytics',
      description: 'Leverage historical data and AI models to forecast project completion dates, resource needs, and potential risks before they impact delivery.',
      icon: '🔮',
      category: 'predictions',
      benefits: [
        'Accurate delivery date predictions',
        'Resource planning optimization',
        'Risk identification and mitigation',
        'Scenario planning capabilities'
      ],
      metrics: [
        'Completion Probability',
        'Resource Utilization',
        'Risk Assessment Score',
        'Timeline Confidence'
      ],
      visual: {
        type: 'timeline',
        data: {
          timeline: [
            { date: '2024-01', value: 75, label: 'Q1 Milestone', status: 'completed' },
            { date: '2024-04', value: 60, label: 'Q2 Release', status: 'in-progress' },
            { date: '2024-07', value: 85, label: 'Q3 Feature', status: 'planned' },
            { date: '2024-10', value: 70, label: 'Q4 Launch', status: 'planned' }
          ]
        },
        animated: true,
        interactive: true,
        colorScheme: 'purple',
        size: 'medium'
      },
      priority: 3,
      isNew: false
    },
    {
      id: 'code-deployment-analytics',
      title: 'Code-to-Deployment Analytics',
      description: 'Track the complete journey from code commit to production deployment. Measure lead times, deployment frequency, and identify optimization opportunities.',
      icon: '🚀',
      category: 'performance',
      benefits: [
        'End-to-end delivery tracking',
        'Lead time optimization',
        'Deployment frequency analysis',
        'DORA metrics compliance'
      ],
      metrics: [
        'Lead Time for Changes',
        'Deployment Frequency',
        'Mean Time to Recovery',
        'Change Failure Rate'
      ],
      visual: {
        type: 'dashboard',
        data: {
          metrics: [
            { label: 'Lead Time', value: '2.3 days', change: -15, trend: 'down', unit: 'days' },
            { label: 'Deploy Freq', value: '12/week', change: 8, trend: 'up', unit: 'deploys' },
            { label: 'MTTR', value: '45 min', change: -22, trend: 'down', unit: 'minutes' },
            { label: 'Failure Rate', value: '2.1%', change: -5, trend: 'down', unit: '%' }
          ]
        },
        animated: true,
        interactive: true,
        colorScheme: 'green',
        size: 'medium'
      },
      priority: 4,
      isNew: true
    }
  ];

  const handleCardVisible = (cardId: string): void => {
    setVisibleCards(prev => new Set([...prev, cardId]));
  };

  return (
    <section 
      id="features" 
      ref={sectionRef}
      className={`section-padding bg-gradient-to-br ${sectionConfig.background.value} relative overflow-hidden ${className}`}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(99,102,241,0.05),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(59,130,246,0.03),transparent_50%)]"></div>
      
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-purple-500/10 rounded-full blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-br from-amber-400/10 to-orange-500/10 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${
          isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {/* Badge */}
          {sectionConfig.badge && (
            <div className="inline-flex items-center px-6 py-3 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-8 border border-blue-200">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-pulse"></div>
              {sectionConfig.badge.text}
            </div>
          )}

          {/* Subtitle */}
          {sectionConfig.subtitle && (
            <p className="text-lg font-medium text-blue-600 mb-4 tracking-wide uppercase">
              {sectionConfig.subtitle}
            </p>
          )}

          {/* Main Title */}
          <h2 className="text-5xl lg:text-6xl font-bold mb-8">
            <span className="bg-gradient-to-r from-slate-900 via-blue-800 to-slate-900 bg-clip-text text-transparent">
              {sectionConfig.title}
            </span>
          </h2>

          {/* Description */}
          {sectionConfig.description && (
            <p className="text-xl lg:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              {sectionConfig.description}
            </p>
          )}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {analyticsFeatures.map((feature, index) => (
            <div
              key={feature.id}
              className={`transition-all duration-700 ${
                isLoaded && isIntersecting 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ 
                transitionDelay: `${(index * 200) + 400}ms` 
              }}
            >
              <FeatureCard
                feature={feature}
                onVisible={() => handleCardVisible(feature.id)}
                isVisible={visibleCards.has(feature.id)}
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-20 transition-all duration-1000 delay-1000 ${
          isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/50 shadow-xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Ready to Transform Your Analytics?
            </h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              See how these powerful analytics features can help your team deliver faster and more predictably.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover-lift">
                Explore Analytics Dashboard
              </button>
              <button className="text-slate-700 px-8 py-4 rounded-xl font-semibold text-lg hover:text-blue-600 transition-colors duration-300 border border-slate-300 hover:border-blue-300 bg-white/50">
                View Live Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}