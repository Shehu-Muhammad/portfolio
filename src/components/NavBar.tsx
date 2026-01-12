'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function NavBar() {
  const pathname = usePathname();
  const addActiveClass = (linkPath: string) => {
    return pathname === linkPath
      ? 'bg-blue-200 text-blue-800 font-bold active'
      : 'text-blue-600';
  };

  return (
    <nav className='flex justify-center space-x-4 p-4 bg-gray-100 mx-auto max-w-4xl'>
      <Link href='/' className={`px-3 py-2 rounded ${addActiveClass('/')}`}>
        Home
      </Link>
      <Link
        href='/about'
        className={`px-3 py-2 rounded ${addActiveClass('/about')}`}
      >
        About
      </Link>
      <Link
        href='/projects'
        className={`px-3 py-2 rounded ${addActiveClass('/projects')}`}
      >
        Projects
      </Link>
    </nav>
  );
}
