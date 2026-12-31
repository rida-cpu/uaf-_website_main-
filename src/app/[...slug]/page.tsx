'use client';

import dynamic from 'next/dynamic';

const App = dynamic(() => import('../../App'), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-screen items-center justify-center bg-white font-semibold text-black">
      Loading UAF Portal…
    </div>
  ),
});

export default function RoutedPage() {
  return <App />;
}
