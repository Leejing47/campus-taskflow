export default function NoteTagFilter({ keyword, onChange }) {
  return (
    <input
      className="search-input"
      placeholder="搜索标题或标签"
      value={kayword}
      onChange={event => onChange(event.target.value)}
    />
  )
}