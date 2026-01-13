export default function Footer() {
  return (
    <footer className='border-t mt-24'>
      <div className='max-w-5xl mx-auto px-6 py-8 text-sm text-gray-600 flex flex-col md:flex-row justify-between gap-4'>
        <p>© {new Date().getFullYear()} Shehu Muhammad</p>

        <div className='flex gap-4'>
          <a
            href='https://github.com/Shehu-Muhammad'
            target='_blank'
            className='hover:underline'
          >
            GitHub
          </a>
          <a
            href='https://linkedin.com'
            target='_blank'
            className='hover:underline'
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
