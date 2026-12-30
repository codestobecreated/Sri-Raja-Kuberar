'use client';
import { useEffect } from 'react';
import { Button } from '@/components/ui';

/** Shown when a page fails; the rest of the site keeps working. */
export default function ErrorPage({ error, retry }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <h1 className="font-display text-4xl text-temple-900">This page could not be shown</h1>
      <p className="text-gray-700 mt-3">Something went wrong on our side. Please try again, or go back to the home page.</p>
      <div className="flex justify-center gap-3 mt-6"><Button onClick={() => retry()}>Try again</Button><Button variant="outline" href="/">Home</Button></div>
    </div>
  );
}
