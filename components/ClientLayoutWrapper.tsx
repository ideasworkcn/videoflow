'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/Header';

export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  
  if (pathname?.includes('/pptedit/show')) {
    return (
      <>
        <main className="flex-grow">
          {children}
        </main>
      </>
    );
  }  

  return  (
    <>
        <Header />
        <main className="flex-grow">
            {children}
        </main>
    </>
  );
}