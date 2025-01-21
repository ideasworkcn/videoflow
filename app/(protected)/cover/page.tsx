"use client"
import dynamic from 'next/dynamic';

const Cover = dynamic(() => import('./cover'), {
  ssr: false,
  loading: () => <div className="flex justify-center items-center h-64">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                </div>
});

export default function Page() {
  return <Cover />;
}
