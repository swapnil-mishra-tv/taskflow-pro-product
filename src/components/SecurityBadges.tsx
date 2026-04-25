import { useState, useEffect } from 'react';
import { SecurityBadge, BadgeCategory } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface SecurityBadgesProps {
  className?: string;
}

const securityBadges: SecurityBadge[] = [
  {
    id: 'soc2',
    name: 'SOC 2 Type II',
    description: 'Security, availability, and confidentiality controls audited and certified',
    badgeUrl: undefined,
    verificationUrl: '#soc2-verification',
    category: 'compliance',
    priority: 1
  },
  {
    id: 'gdpr',
    name: 'GDPR Compliant',
    description: 'Full compliance with European data protection regulations',
    badgeUrl: undefined,
    verificationUrl: '#gdpr-compliance',
    category: 'privacy',
    priority: 2
  },
  {
    id: 'iso27001',
    name: 'ISO 27001',
    description: 'International standard for information security management',
    badgeUrl: undefined,
    verificationUrl: '#iso27001-cert',
    category: 'security',
    priority: 3
  },
  {
    id: 'hipaa',
    name: 'HIPAA Ready',
    description: 'Healthcare data protection standards compliance',
    badgeUrl: undefined,
    verificationUrl: '#hipaa-compliance',
    category: 'compliance',
    priority: 4
  }
];

export function SecurityBadges({ className = '' }: SecurityBadgesProps): JSX.Element {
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

  const getCategoryColor = (category: BadgeCategory): string => {
    const colors = {
      security: 'from-red-500 to-rose-600',
      compliance: 'from-blue-500 to-indigo-600',
      privacy: 'from-green-500 to-emerald-600',
      certification: 'from-purple-500 to-violet-600',
      audit: 'from-amber-500 to-orange-600',
      standard: 'from-slate-500 to-gray-600'
    };
    return colors[category] ?? colors.security;
  };

  const getCategoryIcon = (category: BadgeCategory): string => {
    const icons = {
      security: '🔒',
      compliance: '✅',
      privacy: '🛡️',
      certification: '🏆',
      audit: '📋',
      standard: '⭐'
    };
    return icons[category] ?? icons.security;
  };

  const handleVerificationClick = (badge: SecurityBadge): void => {
    if (badge.verificationUrl) {
      // In a real app, this would open the verification link
      console.log('Opening verification for:', badge.name);
    }
  };

  const sortedBadges = [...securityBadges].sort((a, b) => a.priority - b.priority);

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
          Security & Compliance
        </h3>
        <p className="text-slate-600 leading-relaxed">
          Enterprise-grade security with industry-leading compliance certifications to protect your data.
        </p>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {sortedBadges.map((badge, index) => (
          <div
            key={badge.id}
            className={`transition-all duration-700 ${
              isLoaded && isIntersecting 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
            style={{ 
              transitionDelay: `${(index * 150) + 300}ms` 
            }}
          >
            <div className="bg-white rounded-xl p-6 border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
                 onClick={() => handleVerificationClick(badge)}>
              {/* Badge Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className={`w-12 h-12 bg-gradient-to-br ${getCategoryColor(badge.category)} rounded-lg flex items-center justify-center text-white text-xl mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {badge.badgeUrl ? (
                      <img 
                        src={badge.badgeUrl} 
                        alt={`${badge.name} badge`}
                        className="w-8 h-8 object-contain"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent) {
                            parent.textContent = getCategoryIcon(badge.category);
                          }
                        }}
                      />
                    ) : (
                      getCategoryIcon(badge.category)
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors duration-300">
                      {badge.name}
                    </h4>
                    <div className="text-xs text-slate-500 uppercase tracking-wide font-medium">
                      {badge.category.replace('-', ' ')}
                    </div>
                  </div>
                </div>
                
                {badge.verificationUrl && (
                  <div className="text-blue-500 group-hover:text-blue-600 transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-slate-600 text-sm leading-relaxed">
                {badge.description}
              </p>

              {/* Verification Link */}
              {badge.verificationUrl && (
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <span className="text-blue-600 text-sm font-medium group-hover:text-blue-700 transition-colors duration-300">
                    View Verification →
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Trust Indicator */}
      <div className={`mt-8 transition-all duration-1000 delay-700 ${
        isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/50">
          <div className="flex items-center justify-center text-sm text-slate-600">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            <span className="font-medium">All certifications independently verified and regularly audited</span>
          </div>
        </div>
      </div>
    </div>
  );
}