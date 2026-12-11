export default function Home() {
  return (
    <main className="mx-auto flex min-h-[55vh] max-w-site items-center px-page py-layout">
      <div className="max-w-reading">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted">Personal website</p>
        <h1 className="mt-5 font-editorial text-5xl leading-[1.08] tracking-tight sm:text-6xl">
          Curious mind. <span className="italic">Analytical thinking.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
          A space for projects, thoughts, learning, and interests.
        </p>
      </div>
    </main>
  );
}
