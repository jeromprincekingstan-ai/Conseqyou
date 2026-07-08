export default function Footer() {
  return (
    <footer
      id="connect"
      className="relative bg-[#0a0a0a] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <div className="mb-16">
          <h2 className="font-space text-4xl sm:text-5xl lg:text-[60px] font-normal leading-[1.1] tracking-[-2.4px] text-white mb-6">
            Make Life Direction Visible
            <br />
            While It's Still Forming.
          </h2>
          <p className="font-inter text-lg text-white/50 max-w-xl">
            Not to control behavior. But to{' '}
            <span className="text-white font-medium">reveal it.</span>
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <a
              href="mailto:ConseqYou@gmail.com"
              className="font-space text-xl text-white/70 hover:text-white transition-colors duration-300"
            >
              ConseqYou@gmail.com
            </a>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/conseqyou?igsh=aXB5czBta3lsdzhl"
              className="font-space text-sm tracking-wider uppercase text-white/40 hover:text-white transition-colors duration-300"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-inter text-xs text-white/30">
            &copy; {new Date().getFullYear()} ConseqYou Inc. All rights reserved.
          </p>
          <p className="font-inter text-xs text-white/30">
            A Personal Consequence Intelligence System
          </p>
        </div>
      </div>
    </footer>
  )
}
