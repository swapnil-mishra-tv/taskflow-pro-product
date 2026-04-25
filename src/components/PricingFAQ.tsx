import { useState } from 'react';
import type { PricingFAQ } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface PricingFAQProps {
  className?: string;
}

const faqData: PricingFAQ[] = [
  {
    id: 'what-is-usage-based',
    question: 'What exactly is usage-based pricing?',
    answer: 'Usage-based pricing means you only pay for what you actually use. Instead of buying seats for your entire team, you pay for active users who actually use the platform each month, plus the projects they work on. This typically results in 30-50% cost savings compared to traditional per-seat pricing.',
    category: 'pricing-model',
    priority: 1
  },
  {
    id: 'how-active-users-counted',
    question: 'How do you count "active users"?',
    answer: 'An active user is someone who logs in and performs any action in TaskFlow Pro during a billing month. This includes viewing dashboards, updating tasks, commenting, or any other platform interaction. Users who don\'t log in or only receive email notifications are not counted as active.',
    category: 'pricing-model',
    priority: 2
  },
  {
    id: 'billing-frequency',
    question: 'How often am I billed?',
    answer: 'You can choose monthly or annual billing. Monthly billing is processed at the end of each month based on your actual usage. Annual billing offers a 15% discount and is billed upfront based on your estimated usage, with adjustments made quarterly.',
    category: 'billing',
    priority: 3
  },
  {
    id: 'cost-predictability',
    question: 'How can I predict my monthly costs?',
    answer: 'Our pricing calculator gives you real-time estimates based on your team size and project count. You can also set usage alerts and spending limits in your dashboard. Most teams find their costs are very predictable after the first month as usage patterns stabilize.',
    category: 'billing',
    priority: 4
  },
  {
    id: 'overage-charges',
    question: 'Are there any overage charges or hidden fees?',
    answer: 'No hidden fees or surprise charges. You\'ll only pay for the base plan plus your actual usage (active users × projects). We provide real-time usage tracking and alerts so you always know where you stand. All pricing is transparent and shown upfront.',
    category: 'billing',
    priority: 5
  },
  {
    id: 'plan-changes',
    question: 'Can I change plans or cancel anytime?',
    answer: 'Yes, you can upgrade, downgrade, or cancel your plan at any time. Changes take effect immediately, and you\'ll only be charged for actual usage. There are no long-term contracts or cancellation fees. Your data remains accessible for 30 days after cancellation.',
    category: 'account',
    priority: 6
  },
  {
    id: 'free-trial',
    question: 'What\'s included in the free trial?',
    answer: 'The 14-day free trial includes full access to all features in the Professional plan for up to 10 users and 5 projects. No credit card required to start. You can invite your team and test all analytics features before committing to a paid plan.',
    category: 'trial',
    priority: 7
  },
  {
    id: 'enterprise-pricing',
    question: 'How does Enterprise pricing work?',
    answer: 'Enterprise pricing is customized based on your specific needs, team size, and required features. It includes volume discounts, custom integrations, dedicated support, and flexible payment terms. Contact our sales team for a personalized quote.',
    category: 'enterprise',
    priority: 8
  },
  {
    id: 'data-export',
    question: 'Can I export my data if I cancel?',
    answer: 'Yes, you can export all your data at any time, including during the 30-day grace period after cancellation. We provide exports in multiple formats (CSV, JSON, PDF reports) and can assist with data migration to other platforms if needed.',
    category: 'account',
    priority: 9
  },
  {
    id: 'payment-methods',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans. Enterprise customers can also use purchase orders and invoicing. All payments are processed securely through Stripe.',
    category: 'billing',
    priority: 10
  }
];

const categories = [
  { id: 'all', label: 'All Questions', count: faqData.length },
  { id: 'pricing-model', label: 'Pricing Model', count: faqData.filter(faq => faq.category === 'pricing-model').length },
  { id: 'billing', label: 'Billing', count: faqData.filter(faq => faq.category === 'billing').length },
  { id: 'account', label: 'Account', count: faqData.filter(faq => faq.category === 'account').length },
  { id: 'trial', label: 'Free Trial', count: faqData.filter(faq => faq.category === 'trial').length },
  { id: 'enterprise', label: 'Enterprise', count: faqData.filter(faq => faq.category === 'enterprise').length }
];

export function PricingFAQ({ className = '' }: PricingFAQProps): JSX.Element {
  const [activeCategory, setActiveCategory] = useState('all');
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');

  const [sectionRef, { isIntersecting }] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '-50px',
    triggerOnce: true
  });

  const toggleItem = (itemId: string): void => {
    setOpenItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const filteredFAQs = faqData
    .filter(faq => activeCategory === 'all' || faq.category === activeCategory)
    .filter(faq => 
      searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => a.priority - b.priority);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchQuery(e.target.value);
  };

  return (
    <div 
      ref={sectionRef as React.RefObject<HTMLDivElement>}
      className={`${className}`}
    >
      <div className={`text-center mb-16 transition-all duration-1000 ${
        isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
          Frequently Asked Questions
        </h3>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Everything you need to know about our usage-based pricing model and billing.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Search and Filter */}
        <div className={`mb-12 transition-all duration-1000 delay-200 ${
          isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-12 pr-4 py-4 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors duration-300"
              />
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">
                <span className="text-xl">🔍</span>
              </div>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {category.label}
                <span className="ml-2 text-xs opacity-75">({category.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🤔</div>
              <h4 className="text-xl font-semibold text-slate-900 mb-2">
                No questions found
              </h4>
              <p className="text-slate-600">
                Try adjusting your search or category filter.
              </p>
            </div>
          ) : (
            filteredFAQs.map((faq, index) => (
              <div
                key={faq.id}
                className={`bg-white border-2 border-slate-200 rounded-2xl overflow-hidden transition-all duration-700 hover:border-slate-300 hover:shadow-lg ${
                  isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${(index * 100) + 400}ms` }}
              >
                <button
                  onClick={() => toggleItem(faq.id)}
                  className="w-full p-6 text-left hover:bg-slate-50 transition-colors duration-300 focus:outline-none focus:bg-slate-50"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-slate-900 pr-4">
                      {faq.question}
                    </h4>
                    <div className={`w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center transition-transform duration-300 flex-shrink-0 ${
                      openItems.has(faq.id) ? 'rotate-180' : ''
                    }`}>
                      <span className="text-slate-600">↓</span>
                    </div>
                  </div>
                </button>
                
                <div className={`overflow-hidden transition-all duration-500 ${
                  openItems.has(faq.id) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-6 pb-6">
                    <div className="border-t border-slate-200 pt-4">
                      <p className="text-slate-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Contact Support */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-600 ${
          isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="bg-gradient-to-r from-slate-900 to-blue-900 text-white rounded-3xl p-8">
            <h4 className="text-2xl font-bold mb-4">
              Still Have Questions?
            </h4>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Our team is here to help you understand our pricing and find the perfect plan for your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-slate-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-slate-100 transition-all duration-300 shadow-lg hover:shadow-xl">
                Contact Sales
              </button>
              <button className="text-white px-8 py-4 rounded-xl font-semibold text-lg hover:text-blue-300 transition-colors duration-300 border border-white/30 hover:border-white/50">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}