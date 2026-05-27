import { useEffect, useMemo, useState } from "react"
import { noteApi } from "@/api/noteApi"
import NoteEditor from "@/features/note/NoteEditor"
import NoteList from "@/features/note/NoteList"
import NotePreview from "@/features/note/NotePreview"
import NoteTagFilter from "@/features/note/NoteTagFilter"

export default function NotePage() {
  const [notes, setNotes] = useState([])
  const [keyword, setKeyword] = useState("")
  const [activeNote, setActiveNote] = useState(null)

  useEffect(() => {
    noteApi.list().then(data => {
      setNotes(data)
      setActiveNote(data[0] || null)
    })
  }, [])

  async function addNote(note) {
    const created = await noteApi.create(note)
    setNotes([created, ...notes])
    setActiveNote(created)
  }

  async function deleteNote(id) {
    await noteApi.remove(id)
    const nextNotes = notes.filter(note => note.id !== id)
    setNotes(nextNotes)
    setActiveNote(nextNotes[0] || null)
  }

  const visibleNotes = useMemo(() => {
    return notes.filter(note => {
      const text = `${note.title} ${note.tags.join(" ")}`
      return text.includes(keyword)
    })
  }, [notes, keyword])

  return (
    <div className="page-stack">
      <section className="page-card">
        <h2>学习笔记</h2>
        <NoteEditor onSubmit={addNote} />
      </section>
      <div className="note-grid">
        <section className="page-card">
          <NoteTagFilter keyword={keyword} onChange={setKeyword} />
          <NoteList notes={visibleNotes} activeId={activeNote?.id} onSelect={setActiveNote} onDelete={deleteNote} />
        </section>
        <section className="page-card">
          <NotePreview note={activeNote} />
        </section>
      </div>
    </div>
  )
}