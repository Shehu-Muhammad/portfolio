import Container from '@/components/Container';
import Link from 'next/link';

export default function HomePage() {
  return (
    <Container>
      <main>
        {/* HERO */}
        <section className='py-28'>
          <h1 className='text-4xl md:text-6xl font-bold tracking-tight text-gray-900'>
            Shehu Muhammad
          </h1>
          <p className='mt-4 text-xl md:text-2xl text-gray-600'>
            Full-Stack Web Developer
          </p>
          <p className='mt-6 max-w-2xl text-gray-700 leading-relaxed text-lg'>
            I build scalable, user-focused web applications using modern
            frontend frameworks and reliable backend systems.
          </p>
          <div className='mt-10 flex flex-wrap gap-4'>
            <Link
              href='/projects'
              className='inline-flex items-center justify-center px-6 py-3 rounded-lg bg-black text-white font-medium hover:bg-gray-800 transition'
            >
              View Projects
            </Link>
            <Link
              href='/resume'
              className='inline-flex items-center justify-center px-6 py-3 rounded-lg border border-gray-300 font-medium text-gray-900 hover:bg-gray-100 transition'
            >
              Download Resume
            </Link>
          </div>
        </section>
        {/* SKILLS */}
        <section className='py-20 border-t border-gray-200'>
          <h2 className='text-2xl font-semibold text-gray-900'>Skills</h2>
          <div className='mt-8 grid grid-cols-1 md:grid-cols-2 gap-8'>
            {[
              ['Frontend', 'React, Next.js, TypeScript, Tailwind CSS'],
              ['Backend', 'Node.js, Express, REST APIs'],
              ['Databases', 'PostgreSQL, MongoDB'],
              ['Tools', 'Git, GitHub, Vercel, CI/CD'],
            ].map(([title, desc]) => (
              <div key={title}>
                <h3 className='font-medium text-gray-900'>{title}</h3>
                <p className='mt-1 text-gray-600'>{desc}</p>
              </div>
            ))}
          </div>
        </section>
        {/* PROJECTS */}
        <section className='py-20 border-t border-gray-200'>
          <div className='flex justify-between items-center'>
            <h2 className='text-2xl font-semibold text-gray-900'>
              Featured Projects
            </h2>
            <Link
              href='/projects'
              className='text-sm font-medium text-gray-600 hover:text-gray-900 transition'
            >
              View all →
            </Link>
          </div>
          <div className='mt-10 grid grid-cols-1 md:grid-cols-2 gap-8'>
            {[
              {
                title: 'Recipe Discovery App',
                desc: 'Full-stack app integrating external APIs to search and filter recipes.',
                tech: 'Next.js • Node.js • REST API',
              },
              {
                title: 'OSRS Flipping Tool',
                desc: 'Data-driven tool calculating margins and profit projections.',
                tech: 'Next.js • APIs • Data Visualization',
              },
            ].map((p) => (
              <div
                key={p.title}
                className='rounded-xl border border-gray-200 p-6 hover:shadow-md transition inline-block'
              >
                <h3 className='font-semibold text-gray-900'>{p.title}</h3>
                <p className='mt-2 text-gray-600'>{p.desc}</p>
                <p className='mt-4 text-sm text-gray-500'>{p.tech}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </Container>
  );
}
