import Lefttop from "./components/left/Lefttop"
import RightTop from "./components/right/righttop"
import "./components/right/RightTop.css"
const App = () => {
  return (
    <main className="page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=Instrument+Sans:wght@400;500;600&display=swap');

        :root {
          --petrol: #0e2f3a;
          --petrol-soft: #1b4452;
          --paper: #f5f7f8;
          --ink: #12222a;
          --muted: #5d6f78;
          --line: #cfd9de;
          --amber: #f2b544;
          --danger: #b3261e;
          --radius: 10px;
          --display: 'Bricolage Grotesque', 'Segoe UI', sans-serif;
          --body: 'Instrument Sans', system-ui, sans-serif;
        }

        *, *::before, *::after { box-sizing: border-box; }

        body {
          margin: 0;
          font-family: var(--body);
          color: var(--ink);
          background: var(--paper);
          -webkit-font-smoothing: antialiased;
        }

        .page {
          display: grid;
          grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
          min-height: 100vh;
        }
        .panel { padding: clamp(28px, 5vw, 72px); display: flex; }
        .panel-left { background: var(--petrol); color: #eaf1f3; }
        .panel-right { align-items: center; justify-content: center; }

        @media (max-width: 860px) {
          .page { grid-template-columns: 1fr; }
          .panel-right { align-items: flex-start; }
        }
        @media (prefers-reduced-motion: reduce) {
          * { transition: none !important; }
        }
      `}</style>

      <section className="panel panel-left">
        <Lefttop />
      </section>
      <section className="panel panel-right">
        <RightTop />
      </section>
    </main>
  )
}

export default App
