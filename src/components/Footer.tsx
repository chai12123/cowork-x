export default function Footer() {
  return (
    <footer className="bg-bg border-t border-stroke py-12 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left */}
        <div className="text-center md:text-left">
          <p className="font-display text-lg font-bold text-text-primary tracking-wider">COWORK X</p>
          <p className="text-muted text-sm mt-1">สอนโดย ครูชัย — Marketing in Black</p>
        </div>

        {/* Right */}
        <a
          href="https://lin.ee/xNXJBuE"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-accent/40 hover:border-accent text-accent text-sm font-semibold
            px-5 py-2 rounded-full transition-colors duration-200
            focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-glow"
        >
          LINE @Marketinginblack
        </a>
      </div>

      {/* Bottom */}
      <div className="max-w-5xl mx-auto mt-8 flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="text-muted text-xs">เปิดรับสมัครแล้ววันนี้</span>
      </div>
    </footer>
  )
}
