export const Nav = () => {
  return (
    <header className="sticky top-0 z-30 border-b border-[#e8dff0] bg-[#fbf9fd]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-5">
        <a href="/" className="flex items-center gap-2" aria-label="Vikravandi home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#70439a] text-xl font-black text-white shadow-sm shadow-[#70439a]/20">
            V
          </span>
          <div className="leading-none">
            <div className="text-[21px] font-extrabold tracking-tight text-[#30243b]">vikravandi</div>
            <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.24em] text-[#8052a8]">Local Directory</div>
          </div>
        </a>
      </nav>
    </header>
  );
};