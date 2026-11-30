export default function TopBar() {
  return (
    <header className="mx-auto flex max-w-lg items-center justify-between px-4 pt-5 pb-3">
      <div className="flex items-center gap-1.5">
        <span className="text-xs font-extrabold tracking-[0.14em] text-[#F3F6FA]">
          GZOQUERY
        </span>
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[#00E5FF]"
        />
      </div>

      <div className="flex items-center gap-1.5 rounded-full border border-[#00FF88]/25 bg-[#00FF88]/10 px-2.5 py-1 text-[11px] font-semibold text-[#00FF88]">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00FF88]"
        />
        <span>FREE COHORT</span>
      </div>
    </header>
  )
}
