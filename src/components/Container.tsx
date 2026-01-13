export default function Container({ children }: { children: React.ReactNode }) {
  return (
    <main className='max-w-5xl px-6 sm:px-10 lg:px-16 py-10'>{children}</main>
  );
}
