import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 px-6 py-16">
      <div className="text-center">
        <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl md:text-7xl">
          Hello World
        </h1>
        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-slate-500 sm:text-lg">
          A simple, clean start — this page is up and running.
        </p>
      </div>
    </main>
  );
}
