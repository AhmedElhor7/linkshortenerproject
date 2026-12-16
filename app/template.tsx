export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 animate-in flex-col duration-500 ease-snappy fade-in slide-in-from-bottom-2">
      {children}
    </div>
  )
}
