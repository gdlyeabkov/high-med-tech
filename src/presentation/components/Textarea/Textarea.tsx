import './Textarea.css'
import { forwardRef } from 'react'

const Textarea = forwardRef<HTMLTextAreaElement, React.HTMLProps<HTMLTextAreaElement>>(
  (props, ref) => (
    <textarea
      {...props}
      ref={ref}
      className="textarea" />
  )
)

export default Textarea
