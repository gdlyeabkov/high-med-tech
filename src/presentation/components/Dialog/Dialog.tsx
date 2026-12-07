import './Dialog.css'
import Button from '~/presentation/components/Button'
import { forwardRef } from 'react'

type Props =
  React.DialogHTMLAttributes<HTMLDialogElement> &
  {
    title: string,
    actions: React.ReactElement,
    handleCancel?: () => void,
    handleClose?: () => void,
  }

const Dialog = forwardRef<
  HTMLDialogElement,
  React.PropsWithChildren<Props>
>(
  ({
    title,
    children,
    actions,
    handleCancel,
    handleClose,
    ...props
  }, ref
) => (
    <dialog
      {...props}
      ref={ref}
      className="dialog"
      onCancel={handleCancel}>
      <header className="dialog__header">
        <h2 className="dialog__title">{title}</h2>
        <Button icon onClick={handleClose}>
          <img src="/src/assets/close.svg" alt="Закрыть" />
        </Button>
      </header>
      {children}
      {
        actions &&
        (
          <footer className="dialog__actions">
            {actions}
          </footer>
        )
      }
    </dialog>
  )
)

export default Dialog
