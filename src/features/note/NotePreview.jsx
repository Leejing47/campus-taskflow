import { marked } from "marked"

export default function NotePreview({ note }) {
  if (!note) {
    return <div className="empty">选择一篇笔记查看预览</div>
  }

  return (
    <article className="note-preview">
      <h2>{note.title}</h2>
      <div dangerouslySetInnerHTML={{ __html: marked(note.content || "") }} />
    </article>
  )
}