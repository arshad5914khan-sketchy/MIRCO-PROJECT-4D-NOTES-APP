import { useState } from "react"

const App = () => {
  // STEP 1: one state for each input box
  const [name, setname] = useState("")
  const [note, setnote] = useState("")
  const [allNotes, setAllNotes] = useState([])

  function buttonhandler(e) {
    e.preventDefault()
    if (name.trim() === "" || note.trim() === "") return
    setAllNotes([...allNotes, { name: name, note: note }])
    setname("")
    setnote("")
  }

  // delete
  function deleteNote(index) {
    setAllNotes(allNotes.filter((item, i) => i !== index))
  }

  return (
    <div className="body">
      <div className="left">
        <h1>Create Note</h1>
        <form onSubmit={buttonhandler}>
          <input
            type="text"
            placeholder="Enter the Name"
            onChange={(e) => setname(e.target.value)}
            value={name}
          />
          <textarea
            placeholder="Enter the notes"
            onChange={(e) => setnote(e.target.value)}
            value={note}
          ></textarea>
          <button>Save the notes</button>
        </form>
      </div>

      <div className="right">
        <h1>Saved Notes</h1>
        <div className="notes">
          {allNotes.length === 0 && (
            <p className="empty">No notes yet. Write one on the left and save it.</p>
          )}

          {allNotes.map((item, index) => (
            <div className="card" key={index}>
              <h3>{item.name}</h3>
              <p>{item.note}</p>
              <button className="delete" onClick={() => deleteNote(index)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App