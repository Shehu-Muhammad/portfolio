import Link from 'next/link';
import { projects } from '@/lib/projects';

export const metadata = {
  title: 'Projects | Shehu Muhammad',
  description:
    'Selected full-stack projects built with modern web technologies.',
};

export default function ProjectsPage() {
  return (
    <main className='max-w-5xl mx-auto px-6 py-24'>
      <h1 className='text-3xl font-bold tracking-tight'>Projects</h1>

      <div className='mt-12 space-y-8'>
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className='block border rounded-lg p-6 hover:bg-gray-50 transition'
          >
            <h2 className='text-xl font-semibold'>{project.title}</h2>
            <p className='mt-2 text-gray-600'>{project.description}</p>
            <p className='mt-3 text-sm text-gray-500'>
              {project.tech.join(' • ')}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
