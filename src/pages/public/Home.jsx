import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaDumbbell, FaUsers, FaFire, FaShieldAlt, FaClock, FaTrophy,
  FaArrowRight, FaStar, FaCheck, FaUserTie
} from 'react-icons/fa';
import { plansAPI } from '../../services/api';
import UserLayout from '../../layouts/UserLayout';

const stats = [
  { value: '500+', label: 'Active Members' },
  { value: '20+', label: 'Expert Trainers' },
  { value: '50+', label: 'Equipment' },
  { value: '5+', label: 'Years Experience' },
];

const features = [
  { icon: FaDumbbell, title: 'Modern Equipment', desc: 'State-of-the-art machines and free weights for every type of workout.', color: 'text-orange-500', bg: 'bg-orange-500/10' },
  { icon: FaUserTie, title: 'Expert Trainers', desc: 'Certified personal trainers to guide you through your fitness journey.', color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { icon: FaFire, title: 'Custom Programs', desc: 'Beginner, intermediate, and advanced workout plans tailored for you.', color: 'text-red-500', bg: 'bg-red-500/10' },
  { icon: FaShieldAlt, title: 'Safe Environment', desc: 'Clean, sanitized, and safe gym environment with 24/7 security.', color: 'text-green-500', bg: 'bg-green-500/10' },
  { icon: FaClock, title: 'Flexible Hours', desc: 'Open 6 AM – 11 PM, 7 days a week. Train on your schedule.', color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { icon: FaTrophy, title: 'Track Progress', desc: 'Monitor your membership, workout history, and fitness milestones.', color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
];

const testimonials = [
  { name: 'Alex Johnson', role: 'Pro Member', text: 'IronForge Gym transformed my fitness journey. Lost 20kg in 6 months!', rating: 5 },
  { name: 'Sarah Williams', role: 'Elite Member', text: 'The trainers are world-class. Best investment I ever made.', rating: 5 },
  { name: 'Mike Chen', role: 'Basic Member', text: 'Great equipment and friendly staff. Highly recommend to everyone.', rating: 5 },
];

const priceSuffix = { monthly: '/mo', quarterly: '/qtr', 'semi-annual': '/6mo', annual: '/yr' };

export default function Home() {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    plansAPI.getAll()
      .then((res) => setPlans(res.data.slice(0, 3)))
      .catch(() => {});
  }, []);

  return (
    <UserLayout>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-900 to-black" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80')" }}
        />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 rounded-full px-4 py-1.5 text-orange-400 text-sm font-medium mb-6">
              <FaFire className="text-xs" /> #1 Gym Management Platform
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
              Transform Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                Body & Mind
              </span>
            </h1>
            <p className="text-zinc-400 text-xl leading-relaxed mb-8 max-w-2xl">
              Join IronForge Gym — where professional trainers, cutting-edge equipment, and personalized plans meet to help you achieve peak fitness.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/register" className="btn-primary text-base flex items-center gap-2">
                Start Your Journey <FaArrowRight />
              </Link>
              <Link to="/plans" className="btn-secondary text-base">
                View Plans
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-14">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-black text-orange-500">{stat.value}</p>
                  <p className="text-zinc-400 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-white mb-3">Why Choose Us?</h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Everything you need to reach your fitness goals under one roof
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="card group hover:border-orange-500/40 transition-all duration-300 hover:-translate-y-1">
                <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <f.icon className={`${f.color} text-xl`} />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Preview */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-white mb-3">Membership Plans</h2>
            <p className="text-zinc-400 text-lg">Choose a plan that fits your goals and budget</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, idx) => {
              const isPopular = idx === 1;
              return (
                <div
                  key={plan._id}
                  className={`relative rounded-xl border p-7 flex flex-col transition-all duration-300 ${
                    isPopular
                      ? 'bg-gradient-to-b from-orange-500/20 to-zinc-900 border-orange-500'
                      : 'bg-zinc-900 border-zinc-800 hover:border-zinc-600'
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                      MOST POPULAR
                    </div>
                  )}
                  <div className="mb-5">
                    <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                    <p className="text-zinc-400 text-sm capitalize">{plan.durationLabel}</p>
                  </div>
                  <div className="mb-6">
                    <span className="text-4xl font-black text-white">₹{plan.price}</span>
                    <span className="text-zinc-400 text-sm">{priceSuffix[plan.durationLabel] || ''}</span>
                  </div>
                  <ul className="space-y-2.5 mb-7 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                        <FaCheck className="text-orange-500 text-xs flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/register"
                    className={`text-center py-2.5 rounded-lg font-semibold text-sm transition-all ${
                      isPopular
                        ? 'bg-orange-500 hover:bg-orange-600 text-white'
                        : 'bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700'
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link to="/plans" className="text-orange-400 hover:text-orange-300 text-sm font-medium inline-flex items-center gap-1">
              View all plans <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-white mb-3">What Members Say</h2>
            <p className="text-zinc-400 text-lg">Real results from real people</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card hover:border-zinc-600 transition-colors">
                <div className="flex gap-0.5 mb-4">
                  {Array(t.rating).fill(0).map((_, i) => (
                    <FaStar key={i} className="text-orange-400 text-sm" />
                  ))}
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{t.name}</p>
                    <p className="text-zinc-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-white mb-4">Ready to Start Your Transformation?</h2>
          <p className="text-orange-100 text-lg mb-8">
            Join thousands of members who already changed their lives at IronForge Gym.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/register" className="bg-white text-orange-600 hover:bg-orange-50 font-bold py-3 px-8 rounded-lg transition-all">
              Join Today
            </Link>
            <Link to="/plans" className="bg-orange-700 hover:bg-orange-800 text-white font-bold py-3 px-8 rounded-lg transition-all">
              See Plans
            </Link>
          </div>
        </div>
      </section>
    </UserLayout>
  );
}
