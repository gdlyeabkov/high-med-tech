import Button from '~/presentation/components/Button'
import Dialog from '~/presentation/components/Dialog'
import { useImperativeHandle, useRef } from 'react'

export type DeleteNoteDialogRef = { show: () => void }

const DeleteNoteDialog: React.FC<{
  ref: React.Ref<DeleteNoteDialogRef>,
  onConfirm: () => void,
  onCancel: () => void,
}> = ({
  ref,
  onConfirm,
  onCancel,
}) => {
    const deleteNoteDialogRef = useRef<HTMLDialogElement>(null)
    
    useImperativeHandle(ref, () => ({
      show: () => deleteNoteDialogRef.current?.showModal()
    }))

    const handleConfirmDeleteNote = () => {
      onConfirm()
      deleteNoteDialogRef.current?.close()
    }

    const handleCloseDeleteNote = () => {
      onCancel()
      deleteNoteDialogRef.current?.close()
    }

    return (
      <Dialog
        title="Удалить заметку?"
        ref={deleteNoteDialogRef}
        actions={
          <>
            <Button
              filled
              danger
              onClick={handleConfirmDeleteNote}>Да</Button>
            <Button secondary onClick={handleCloseDeleteNote}>Нет</Button>
          </>
        }
        handleClose={handleCloseDeleteNote}
        handleCancel={onCancel} />
    )
  }

export default DeleteNoteDialog
