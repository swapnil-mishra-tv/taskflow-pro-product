import { MenuItem } from '../types';

interface FooterProps {
  className?: string;
}

const footerLinks: { [key: string]: MenuItem[] } = {
  product: [
    { id: 'features', label: 'Features', href: '#features' },
    { id: 'pricing', label: 'Pricing', href: '#pricing' },
    { id: 'integrations', label: 'Integrations', href: '#integrations' },
    { id: 'api', label: 'API', href: '#api' }
  ],
  company: [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'careers', label: 'Careers', href: '#careers' },
    { id: 'blog', label: 'Blog', href: '#blog' },
    { id: 'press', label: 'Press', href: '#press' }
  ],
  support: [
    { id: 'help', label: 'Help Center', href: '#help' },
    { id: 'contact', label: 'Contact', href: '#contact' },
    { id: 'status', label: 'Status', href: '#status' },
    { id: 'community', label: 'Community', href: '#community' }
  ],
  legal: [
    { id: 'privacy', label: 'Privacy', href: '#privacy' },
    { id: 'terms', label: 'Terms', href: '#terms' },
    { id: 'security', label: 'Security', href: '#security' },
    { id: 'cookies', label: 'Cookies', href: '#cookies' }
  ]
};

const socialLinks = [
  { id: 'twitter', label: 'Twitter', href: '#twitter', icon: '𝕏' },
  { id: 'linkedin', label: 'LinkedIn', href: '#linkedin', icon: 'in' },
  { id: 'github', label: 'GitHub', href: '#github', icon: 'gh' },
  { id: 'discord', label: 'Discord', href: '#discord', icon: 'dc' }
];

export function Footer({ className = '' }: FooterProps): JSX.Element {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`bg-slate-900 text-white ${className}`}>
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-white to-amber-400 rounded-lg flex items-center justify-center">
                  <span className="text-slate-900 font-bold text-sm">TF</span>
                </div>
                <span className="text-xl font-bold">TaskFlow Pro</span>
              </div>
              <p className="text-slate-400 mb-6 max-w-sm">
                Streamline your workflow with intelligent task management. 
                Built for teams that value efficiency and clarity.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors duration-200"
                    aria-label={social.label}
                  >
                    <span className="text-sm font-mono">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h3 className="font-semibold text-white mb-4">Product</h3>
              <ul className="space-y-3">
                {footerLinks.product.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h3 className="font-semibold text-white mb-4">Support</h3>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h3 className="font-semibold text-white mb-4">Legal</h3>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-400 text-sm">
              © {currentYear} TaskFlow Pro. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm text-slate-400">
              <span>Made with ❤️ for productive teams</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}