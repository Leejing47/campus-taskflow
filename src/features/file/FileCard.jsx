export default function FileCard({ file, onDelete }) {
  return (
    <article className="file-card">
      <span>{file.type}</span>
      <h3>{file.name}</h3>
      <p>{file.size} · {file.createdAt}</p>
      {file.url && <a href={file.url} target="_blank" rel="noreferrer">打开链接</a>}
      <button onClick={() => onDelete(file.id)}>删除</button>
    </article>
  )
}