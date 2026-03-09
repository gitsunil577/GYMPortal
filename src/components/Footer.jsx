import { Link } from 'react-router-dom';
import { FaDumbbell, FaInstagram, FaFacebook, FaTwitter, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <FaDumbbell className="text-white text-sm" />
              </div>
              <span className="text-white font-bold text-lg">
                Iron<span className="text-orange-500">Forge</span> Gym
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
              Your ultimate fitness destination. Professional trainers, premium equipment, and personalized programs to help you reach your goals.
            </p>
            <div className="flex gap-4 mt-4">
              {[FaInstagram, FaFacebook, FaTwitter].map((Icon, i) => (
                <a key={i} href="#" className="text-zinc-500 hover:text-orange-500 transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {[['/', 'Home'], ['/plans', 'Membership Plans'], ['/login', 'Member Login'], ['/register', 'Join Now']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-zinc-400 hover:text-orange-400 text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-zinc-400 text-sm">
                <FaMapMarkerAlt className="text-orange-500 flex-shrink-0" />
                123 Fitness Street, Gym City
              </li>
              <li className="flex items-center gap-2 text-zinc-400 text-sm">
                <FaPhone className="text-orange-500 flex-shrink-0" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-2 text-zinc-400 text-sm">
                <FaEnvelope className="text-orange-500 flex-shrink-0" />
                info@ironforgegym.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-zinc-500 text-sm">© 2024 IronForge Gym. All rights reserved.</p>
          <p className="text-zinc-600 text-xs">Built with React.js + Node.js + MongoDB</p>
        </div>
      </div>
    </footer>
  );
}
