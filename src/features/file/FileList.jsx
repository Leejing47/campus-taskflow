import FileCard from "./FileCard"

export default function FileList({ files, onDelete }) {
  if (files.length === 0) {
    return <div className="empty">暂无资料</div>
  }

  return (
    <div className="file-grid">
      {files.map(file => (
        <FileCard key={file.id} file={file} onDelete={onDelete} />
      ))}
    </div>
  )
}