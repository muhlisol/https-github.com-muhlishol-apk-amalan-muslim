'use client';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  gradient: string;
  href?: string;
}

export default function FeatureCard({ title, description, icon, gradient, href }: FeatureCardProps) {
  return (
    <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 group">
      <div className={`w-12 h-12 ${gradient} rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
        <span className="text-white text-xl">{icon}</span>
      </div>
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 text-center">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
        {description}
      </p>
      {href && (
        <div className="mt-6 text-center">
          <a
            href={href}
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium transition-colors duration-200"
          >
            Selengkapnya
            <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      )}
    </div>
  );
}