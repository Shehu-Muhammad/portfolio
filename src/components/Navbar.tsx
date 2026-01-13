import Link from 'next/link';

export default function Navbar() {
  return (
    <header className='border-b'>
      <nav className='max-w-5xl mx-auto px-6 h-16 flex items-center justify-between'>
        <Link href='/' className='font-semibold text-lg'>
          Shehu
        </Link>

        <div className='flex gap-6 text-sm font-medium'>
          <Link href='/projects' className='hover:text-gray-600'>
            Projects
          </Link>
          <Link href='/about' className='hover:text-gray-600'>
            About
          </Link>
          <Link href='/contact' className='hover:text-gray-600'>
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
