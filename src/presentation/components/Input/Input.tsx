import './Input.css'
import clsx from 'clsx'
import { forwardRef } from 'react'

const Input = forwardRef<HTMLInputElement, React.HTMLProps<HTMLInputElement>>(
  (props, ref) => (
    <input
      {...props}
      ref={ref}
      className={clsx('input', props.className)} />
  )
)

export default Input
