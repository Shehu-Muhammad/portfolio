'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');

    const formData = new FormData(e.currentTarget);

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message'),
      }),
    });

    if (res.ok) {
      setStatus('success');
      e.currentTarget.reset();
    } else {
      setStatus('error');
    }
  }

  return (
    <main className='max-w-5xl mx-auto px-6 py-28'>
      <h1 className='text-3xl md:text-4xl font-bold tracking-tight text-gray-900'>
        Contact
      </h1>

      <p className='mt-4 max-w-xl text-gray-600 text-lg'>
        Have a question, opportunity, or want to work together? Reach out below.
      </p>

      <form onSubmit={handleSubmit} className='mt-12 max-w-xl space-y-6'>
        {['Name', 'Email'].map((label) => (
          <div key={label}>
            <label className='block text-sm font-medium text-gray-700'>
              {label}
            </label>
            <input
              name={label.toLowerCase()}
              type={label === 'Email' ? 'email' : 'text'}
              required
              className='mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-black focus:ring-2 focus:ring-black outline-none'
            />
          </div>
        ))}

        <div>
          <label className='block text-sm font-medium text-gray-700'>
            Message
          </label>
          <textarea
            name='message'
            rows={5}
            required
            className='mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-black focus:ring-2 focus:ring-black outline-none'
          />
        </div>

        <button
          type='submit'
          disabled={status === 'loading'}
          className='inline-flex items-center justify-center rounded-lg bg-black px-6 py-3 text-white font-medium hover:bg-gray-800 transition disabled:opacity-60'
        >
          {status === 'loading' ? 'Sending...' : 'Send Message'}
        </button>

        {status === 'success' && (
          <p className='text-sm text-green-600'>Message sent successfully.</p>
        )}

        {status === 'error' && (
          <p className='text-sm text-red-600'>
            Something went wrong. Please try again.
          </p>
        )}
      </form>
    </main>
  );
}
