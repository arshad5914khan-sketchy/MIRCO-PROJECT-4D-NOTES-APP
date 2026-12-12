import Navbarleft from './Navbarleft'
import Navbarright from './Navbarright'

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between">
      <Navbarleft />
      <Navbarright />
    </nav>
  )
}

export default Navbar