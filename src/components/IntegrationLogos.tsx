import { useState, useEffect } from 'react';
import { Integration, IntegrationCategory } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface IntegrationLogosProps {
  className?: string;
}

const integrations: Integration[] = [
  {
    id: 'github',
    name: 'GitHub',
    description: 'Sync repositories, pull requests, and commit data',
    logoUrl: undefined,
    category: 'version-control',
    popular: true,
    comingSoon: false
  },
  {
    id: 'jira',
    name: 'Jira',
    description: 'Import issues, epics, and project data',
    logoUrl: undefined,
    category: 'project-management',
    popular: true,
    comingSoon: false
  },
  {
    id: 'slack',
    name: 'Slack',
    description: 'Real-time notifications and team updates',
    logoUrl: undefined,
    category: 'communication',
    popular: true,
    comingSoon: false
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    description: 'Complete DevOps platform integration',
    logoUrl: undefined,
    category: 'version-control',
    popular: true,
    comingSoon: false
  },
  {
    id: 'jenkins',
    name: 'Jenkins',
    description: 'CI/CD pipeline monitoring and analytics',
    logoUrl: undefined,
    category: 'ci-cd',
    popular: true,
    comingSoon: false
  },
  {
    id: 'figma',
    name: 'Figma',
    description: 'Design handoff and collaboration tracking',
    logoUrl: undefined,
    category: 'design',
    popular: false,
    comingSoon: false
  },
  {
    id: 'notion',
    name: 'Notion',
    description: 'Documentation and knowledge base sync',
    logoUrl: undefined,
    category: 'documentation',
    popular: false,
    comingSoon: false
  },
  {
    id: 'linear',
    name: 'Linear',
    description: 'Modern issue tracking integration',
    logoUrl: undefined,
    category: 'project-management',
    popular: false,
    comingSoon: true
  }
];

export function IntegrationLogos({ className = '' }: IntegrationLogosProps): JSX.Element {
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

  const getCategoryColor = (category: IntegrationCategory): string => {
    const colors = {
      'version-control': 'from-gray-700 to-gray-900',
      'project-management': 'from-blue-500 to-blue-700',
      'communication': 'from-purple-500 to-purple-700',
      'ci-cd': 'from-green-500 to-green-700',
      'monitoring': 'from-red-500 to-red-700',
      'design': 'from-pink-500 to-pink-700',
      'documentation': 'from-amber-500 to-amber-700',
      'testing': 'from-indigo-500 to-indigo-700'
    };
    return colors[category] ?? colors['project-management'];
  };

  const getCategoryIcon = (category: IntegrationCategory): string => {
    const icons = {
      'version-control': '🔀',
      'project-management': '📋',
      'communication': '💬',
      'ci-cd': '⚙️',
      'monitoring': '📊',
      'design': '🎨',
      'documentation': '📚',
      'testing': '🧪'
    };
    return icons[category] ?? icons['project-management'];
  };

  const renderIntegrationLogo = (integration: Integration): JSX.Element => {
    if (integration.logoUrl) {
      return (
        <img 
          src={integration.logoUrl} 
          alt={`${integration.name} logo`}
          className="w-8 h-8 object-contain"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            const parent = target.parentElement;
            if (parent) {
              parent.innerHTML = `
                <span class="text-xl">${getCategoryIcon(integration.category)}</span>
              `;
            }
          }}
        />
      );
    }

    return (
      <span className="text-xl">{getCategoryIcon(integration.category)}</span>
    );
  };

  const popularIntegrations = integrations.filter(i => i.popular);
  const otherIntegrations = integrations.filter(i => !i.popular);

  return (
    <div 
      ref={sectionRef}
      className={`${className}`}
    >
      {/* Section Header */}
      <div className={`mb-8 transition-all duration-1000 ${
        isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-4">
          Seamless Integrations
        </h3>
        <p className="text-slate-600 leading-relaxed">
          Connect with your existing development tools for a unified workflow experience.
        </p>
      </div>

      {/* Popular Integrations */}
      <div className={`mb-8 transition-all duration-1000 delay-300 ${
        isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <h4 className="text-lg font-semibold text-slate-800 mb-4">Popular Integrations</h4>
        <div className="grid grid-cols-1 gap-3">
          {popularIntegrations.map((integration, index) => (
            <div
              key={integration.id}
              className={`transition-all duration-700 ${
                isLoaded && isIntersecting 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 translate-x-8'
              }`}
              style={{ 
                transitionDelay: `${(index * 100) + 500}ms` 
              }}
            >
              <div className="bg-white rounded-lg p-4 border border-slate-200/50 shadow-sm hover:shadow-md transition-all duration-300 group">
                <div className="flex items-center">
                  <div className={`w-10 h-10 bg-gradient-to-br ${getCategoryColor(integration.category)} rounded-lg flex items-center justify-center text-white mr-4 group-hover:scale-110 transition-transform duration-300`}>
                    {renderIntegrationLogo(integration)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center">
                      <h5 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors duration-300">
                        {integration.name}
                      </h5>
                      {integration.comingSoon && (
                        <span className="ml-2 px-2 py-1 bg-amber-100 text-amber-800 text-xs font-medium rounded-full">
                          Coming Soon
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-600 mt-1">
                      {integration.description}
                    </p>
                  </div>
                  <div className="text-slate-400 group-hover:text-blue-500 transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Other Integrations */}
      <div className={`transition-all duration-1000 delay-700 ${
        isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <h4 className="text-lg font-semibold text-slate-800 mb-4">More Integrations</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {otherIntegrations.map((integration, index) => (
            <div
              key={integration.id}
              className={`transition-all duration-700 ${
                isLoaded && isIntersecting 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-4'
              }`}
              style={{ 
                transitionDelay: `${(index * 100) + 900}ms` 
              }}
            >
              <div className="bg-white rounded-lg p-3 border border-slate-200/50 shadow-sm hover:shadow-md transition-all duration-300 group text-center">
                <div className={`w-8 h-8 bg-gradient-to-br ${getCategoryColor(integration.category)} rounded-lg flex items-center justify-center text-white mx-auto mb-2 group-hover:scale-110 transition-transform duration-300`}>
                  {renderIntegrationLogo(integration)}
                </div>
                <div className="flex items-center justify-center">
                  <h5 className="font-medium text-slate-900 text-sm group-hover:text-blue-600 transition-colors duration-300">
                    {integration.name}
                  </h5>
                  {integration.comingSoon && (
                    <span className="ml-1 w-2 h-2 bg-amber-400 rounded-full"></span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className={`mt-8 transition-all duration-1000 delay-1000 ${
        isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200/50 text-center">
          <h4 className="font-semibold text-blue-900 mb-2">Need a Custom Integration?</h4>
          <p className="text-blue-700 text-sm mb-4">
            Our API makes it easy to connect TaskFlow Pro with any tool in your stack.
          </p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-300 text-sm">
            View API Documentation
          </button>
        </div>
      </div>
    </div>
  );
}