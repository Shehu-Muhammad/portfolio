import Link from 'next/link';

export default function ResumePage() {
  return (
    <main className='max-w-5xl mx-auto px-6 py-24'>
      <h1 className='text-3xl font-bold tracking-tight'>Resume</h1>

      <p className='mt-4 max-w-2xl text-gray-600'>
        Download a PDF copy of my resume or view it directly below.
      </p>

      <div className='mt-8'>
        <Link
          href='/Shehu_Muhammad_Resume.pdf'
          target='_blank'
          className='inline-block rounded-md bg-black px-6 py-3 text-white font-medium hover:bg-gray-800 transition'
        >
          Download Resume (PDF)
        </Link>
      </div>

      {/* Optional embedded preview */}
      <div className='mt-12 border rounded-lg overflow-hidden h-[900px]'>
        <iframe src='/Shehu_Muhammad_Resume.pdf' className='w-full h-full' />
      </div>
    </main>
  );
}
