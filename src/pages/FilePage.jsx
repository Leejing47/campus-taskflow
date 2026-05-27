import { useMemo, useState } from "react"
import { getStorage, setStorage } from "@/utils/storage"
import FileList from "@/features/file/FileList"
import FileUploader from "@/features/file/FileUploader"

const FILE_KEY = "campus_files"

export default function FilePage() {
  const [files, setFiles] = useState(() => getStorage(FILE_KEY, []))
  const [keyword, setKeyword] = useState("")

  function saveFiles(nextFiles) {
    setFiles(nextFiles)
    setStorage(FILE_KEY, nextFiles)
  }

  function addFile(file) {
    saveFiles([file, ...files])
  }

  function deleteFile(id) {
    saveFiles(files.filter((file) => file.id !== id))
  }

  const visibleFiles = useMemo(() => {
    return files.filter(file => `${file.name} ${file.type}`.includes(keyword))
  }, [files, keyword])

  return (
    <div className="page-stack">
      <section className="page-card">
        <h2>学习资料库</h2>
        <FileUploader onSubmit={addFile} />
      </section>
      <section className="page-card">
        <input className="search-input" placeholder="搜索资料" value={keyword} onChange={e => setKeyword(e.target.value)} />
        <FileList files={visibleFiles} onDelete={deleteFile} />
      </section>
    </div>
  )
}