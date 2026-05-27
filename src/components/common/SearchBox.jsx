export default function SearchBox({ value, onChange, placeholder = "搜索" }) {
  return (
    <input
      className="search-input"
      value={value}
      placeholder={placeholder}
      onChange={e => onChange(e.target.value)}
    />
  )
}