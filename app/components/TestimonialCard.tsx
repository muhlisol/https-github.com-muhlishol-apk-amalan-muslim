'use client';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  avatar?: string;
}

export default function TestimonialCard({ quote, author, role, avatar }: TestimonialCardProps) {
  return (
    <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 dark:border-gray-700/50 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center mb-6">
        <div className="flex space-x-1 text-yellow-400">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      </div>
      
      <blockquote className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-6 italic">
        "{quote}"
      </blockquote>
      
      <div className="flex items-center">
        {avatar ? (
          <img src={avatar} alt={author} className="w-12 h-12 rounded-full mr-4" />
        ) : (
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mr-4 flex items-center justify-center">
            <span className="text-white font-bold text-sm">{author.charAt(0)}</span>
          </div>
        )}
        <div>
          <p className="font-semibold text-gray-900 dark:text-white">{author}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">{role}</p>
        </div>
      </div>
    </div>
  );
}