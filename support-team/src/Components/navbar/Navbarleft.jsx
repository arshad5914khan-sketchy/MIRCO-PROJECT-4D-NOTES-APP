import { ChevronDown } from 'lucide-react'

const Navbarleft = () => {
  return (
    <div className="flex items-center gap-4 md:gap-5">
      {/* Logo */}
      <div className="w-7 h-7 rounded-lg border border-neutral-900 flex items-center justify-center text-sm font-bold text-neutral-900">
        A
      </div>
      <div className="hidden sm:block w-px h-4 bg-neutral-300" />

      {/* Links */}
      <div className="flex items-center gap-4 md:gap-6 text-sm font-medium text-neutral-900">
        <div className="cursor-pointer hover:opacity-60">Hero</div>
        <div className="cursor-pointer hover:opacity-60">About</div>
        <div className="flex items-center gap-1.5 cursor-pointer hover:opacity-60">
          Shop <ChevronDown size={14} />
        </div>
        <div className="hidden sm:block cursor-pointer hover:opacity-60">Blog</div>
      </div>
    </div>
  )
}

export default Navbarleft