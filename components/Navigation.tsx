import Link from 'next/link';
import { useRouter } from 'next/router';
import { BarChart3, Calendar } from 'lucide-react';

export default function Navigation() {
  const router = useRouter();
  const isActive = (path: string) => router.pathname === path;
  
  return (
    <nav className="bg-white shadow-md mb-8 rounded-lg">
      <div className="flex gap-2 p-4">
        <Link
          href="/"
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
            isActive('/') ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <BarChart3 className="w-5 h-5" />
          Dashboard
        </Link>
        
        <Link
          href="/calendar"
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
            isActive('/calendar') ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Calendar className="w-5 h-5" />
          Calendar View
        </Link>
      </div>
    </nav>
  );
}