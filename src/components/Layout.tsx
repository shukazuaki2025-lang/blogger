import { Link, Outlet } from 'react-router-dom';
import { PenSquare, BookOpen } from 'lucide-react';

export default function Layout() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
      <header className="border-b border-stone-200 bg-white sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-semibold text-lg hover:text-stone-600 transition-colors">
            <BookOpen className="w-5 h-5" />
            <span>Blogger</span>
          </Link>
          <nav>
            <Link 
              to="/new" 
              className="flex items-center gap-2 bg-stone-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-stone-800 transition-colors"
            >
              <PenSquare className="w-4 h-4" />
              <span>Write</span>
            </Link>
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Outlet />
      </main>
    </div>
  );
}
