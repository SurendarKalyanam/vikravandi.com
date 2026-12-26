export const Nav = () => {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-5">
        <a href="/" className="flex items-center gap-2" aria-label="Vikravandi home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#1d63c5] text-xl font-black text-white">
            V
          </span>
          <div className="leading-none">
            <div className="text-[21px] font-extrabold tracking-tight text-slate-950">vikravandi</div>
            <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.24em] text-[#1d63c5]">Local Directory</div>
          </div>
        </a>

        <div className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
          <a className="transition hover:text-[#1d63c5]" href="#categories">Categories</a>
          <a className="transition hover:text-[#1d63c5]" href="#popular">Popular</a>
          <a className="transition hover:text-[#1d63c5]" href="#about">About</a>
        </div>

        <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-800 transition hover:border-[#1d63c5] hover:text-[#1d63c5]">
          + List Business
        </button>
      </nav>
    </header>
  );
};