import Link from 'next/link';

export default function HomePage() {
  return (
    <main className='max-w-5xl mx-auto px-6'>
      {/* HERO */}
      <section className='py-24'>
        <h1 className='text-4xl md:text-5xl font-bold tracking-tight'>
          Shehu Muhammad
        </h1>
        <p className='mt-4 text-xl text-gray-600'>Full-Stack Web Developer</p>

        <p className='mt-6 max-w-2xl text-gray-700 leading-relaxed'>
          I build scalable, user-focused web applications using modern frontend
          frameworks and reliable backend systems.
        </p>

        <div className='mt-8 flex gap-4'>
          <Link
            href='/projects'
            className='px-6 py-3 rounded-md bg-black text-white font-medium hover:bg-gray-800 transition'
          >
            View Projects
          </Link>

          <Link
            href='/resume'
            className='px-6 py-3 rounded-md border border-gray-300 font-medium hover:bg-gray-100 transition'
          >
            Download Resume
          </Link>
        </div>
      </section>

      {/* SKILLS SNAPSHOT */}
      <section className='py-16 border-t'>
        <h2 className='text-2xl font-semibold'>Skills</h2>

        <div className='mt-6 grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div>
            <h3 className='font-medium'>Frontend</h3>
            <p className='text-gray-600'>
              React, Next.js, TypeScript, Tailwind CSS
            </p>
          </div>

          <div>
            <h3 className='font-medium'>Backend</h3>
            <p className='text-gray-600'>Node.js, Express, REST APIs</p>
          </div>

          <div>
            <h3 className='font-medium'>Databases</h3>
            <p className='text-gray-600'>PostgreSQL, MongoDB</p>
          </div>

          <div>
            <h3 className='font-medium'>Tools</h3>
            <p className='text-gray-600'>Git, GitHub, Vercel, CI/CD</p>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className='py-16 border-t'>
        <div className='flex justify-between items-center'>
          <h2 className='text-2xl font-semibold'>Featured Projects</h2>
          <Link
            href='/projects'
            className='text-sm font-medium text-gray-700 hover:underline'
          >
            View all →
          </Link>
        </div>

        <div className='mt-8 grid grid-cols-1 md:grid-cols-2 gap-8'>
          {/* Placeholder cards for now */}
          <div className='border rounded-lg p-6'>
            <h3 className='font-semibold'>Recipe Discovery App</h3>
            <p className='mt-2 text-gray-600'>
              Full-stack app integrating external APIs to search and filter
              recipes.
            </p>
            <p className='mt-3 text-sm text-gray-500'>
              Next.js • Node.js • REST API
            </p>
          </div>

          <div className='border rounded-lg p-6'>
            <h3 className='font-semibold'>OSRS Flipping Tool</h3>
            <p className='mt-2 text-gray-600'>
              Data-driven tool calculating margins and profit projections.
            </p>
            <p className='mt-3 text-sm text-gray-500'>
              Next.js • APIs • Data Visualization
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
