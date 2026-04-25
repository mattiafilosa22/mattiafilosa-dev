import { ReactNode } from 'react';

interface PageWrapperProps {
  title: string;
  actionButtons?: ReactNode[];
  children: ReactNode;
}

export const PageWrapper = ({ title, actionButtons, children }: PageWrapperProps) => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24 bg-white text-black">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex flex-col">
        <header className="w-full flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">{title}</h1>
          {actionButtons && actionButtons.length > 0 && (
            <div className="flex gap-2">{actionButtons}</div>
          )}
        </header>
        {children}
      </div>
    </main>
  );
};
