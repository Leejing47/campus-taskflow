export default function Modal({ open, title, children, onClose }) {
  if (!open) return null

  return (
    <div className="modal-mask">
      <section className="modal">
        <header>
          <h2>{title}</h2>
          <button onClick={onClose}>关闭</button>
        </header>
        {children}
      </section>
    </div>
  )
}