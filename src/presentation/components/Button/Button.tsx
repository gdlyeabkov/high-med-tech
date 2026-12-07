import './Button.css'
import clsx from 'clsx'
import { forwardRef } from 'react'

type Props =
  React.ButtonHTMLAttributes<HTMLButtonElement> &
  {
    danger?: boolean,
    filled?: boolean,
    secondary?: boolean,
    icon?: boolean,
  }

const Button =
  forwardRef<HTMLButtonElement, Props>(
    (
      {
        secondary = false,
        filled = false,
        danger = false,
        icon = false,
        className,
        ...props
      },
      ref
    ) => {
      const getClasses = () => {
        const result = []
        if (secondary) result.push('_secondary')
        if (filled) result.push('_filled')
        if (danger) result.push('_danger')
        if (icon) result.push('_icon')
        return result.join(' ')
      }

      return (
        <button
          {...props}
          ref={ref}
          className={clsx('button', className, getClasses())} />
      )
    }
  )

export default Button
