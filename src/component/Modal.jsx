import { useEffect, useRef } from 'react'

// A native dialog: Escape, the Close button or a click outside closes it.
export default function Modal({ className, label, onClose, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])

  return (
    <dialog ref={ref} className={className} aria-label={label} onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      <div className="modal-body">
        <button className="close" onClick={() => ref.current.close()}>Close</button>
        {children}
      </div>
    </dialog>
  )
}
