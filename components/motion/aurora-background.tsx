// Decorative, pointer-transparent backdrop: drifting aurora blobs over a masked grid.
export function AuroraBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -top-40 left-[8%] size-[34rem] animate-aurora rounded-full bg-aurora-1/30 blur-[120px]" />
      <div className="absolute top-10 right-[4%] size-[30rem] animate-aurora-reverse rounded-full bg-aurora-2/25 blur-[120px]" />
      <div className="absolute top-72 left-[38%] size-[26rem] animate-aurora rounded-full bg-aurora-3/20 blur-[130px]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
    </div>
  )
}
