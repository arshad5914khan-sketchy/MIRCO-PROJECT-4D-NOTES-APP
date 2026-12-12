import Navbar from './Components/navbar/Navbar'
import Body from './Components/body/Body'

const App = () => {
  return (
    <div className="min-h-screen bg-neutral-200 flex items-center justify-center p-4 md:p-10 font-sans">
      <div className="w-full max-w-6xl bg-white rounded-3xl px-6 md:px-10 py-6 md:py-9 shadow-sm">
        <Navbar />
        <Body />
      </div>
    </div>
  )
}

export default App