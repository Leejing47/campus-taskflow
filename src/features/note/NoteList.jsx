export default function NoteList({ notes, activeId, onSelect, onDelete }) {
  return (
    <div className="note-list">
      {notes.map(note => (
        <article
          key={note.id}
          className={`note-item ${activeId === note.id ? "active" : ""}`}
          onClick={() => onSelect(note)}
        >
          <h3>{note.title}</h3>
          <p>{note.tags.join("/")}</p>
          <button onClick={event => {
            event.stopPropagation()
            onDelete(note.id)
          }}>删除</button>
        </article>
      ))}
    </div>
  )
}