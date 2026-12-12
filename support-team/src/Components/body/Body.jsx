import Bodyleft from './Bodyleft'
import Bodyright from './Bodyright'

const Body = () => {
  return (
    <main className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mt-12 md:mt-24 md:px-0">
      <Bodyleft />
      <Bodyright />
    </main>
  )
}

export default Body