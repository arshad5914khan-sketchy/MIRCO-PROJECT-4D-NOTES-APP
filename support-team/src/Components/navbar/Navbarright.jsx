import { Search, ShoppingBag, User } from 'lucide-react'

const Navbarright = () => {
  return (
    <div className="flex items-center gap-3 md:gap-4">
      <button className="bg-neutral-900 text-white text-sm font-medium px-3.5 py-2 rounded-lg hover:bg-neutral-700 transition-colors">
        Contact
      </button>
      <div className="hidden sm:block w-px h-4 bg-neutral-300" />
      <div className="cursor-pointer text-neutral-900"><Search size={16} /></div>
      <div className="cursor-pointer text-neutral-900"><ShoppingBag size={16} /></div>
      <div className="cursor-pointer text-neutral-900"><User size={16} /></div>
    </div>
  )
}

export default Navbarright