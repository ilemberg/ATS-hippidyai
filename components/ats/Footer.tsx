export function Footer() {
  return (
    <footer className="py-6 text-sm text-neutral-500">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div>© {new Date().getFullYear()} hippidy.ai — simple.smart.hiring</div>
        <div className="flex items-center gap-4">
          <a className="hover:underline" href="#">Status</a>
          <a className="hover:underline" href="#">Changelog</a>
          <a className="hover:underline" href="#">Privacy</a>
          <a className="hover:underline" href="#">Terms</a>
        </div>
      </div>
    </footer>
  )
}


