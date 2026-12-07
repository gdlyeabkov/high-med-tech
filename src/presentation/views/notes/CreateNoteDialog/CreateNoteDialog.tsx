import './CreateNoteDialog.css'
import Button from '~/presentation/components/Button'
import Dialog from '~/presentation/components/Dialog'
import FormControl from '~/presentation/components/FormControl'
import Input from '~/presentation/components/Input'
import Textarea from '~/presentation/components/Textarea'
import { useState, useRef, useImperativeHandle } from 'react'

export type CreateNoteDialogRef = { show: () => void }

const CreateNoteDialog: React.FC<{
  ref: React.Ref<CreateNoteDialogRef>,
  onCreateNote: (title: string, body: string) => void
}> = ({ ref, onCreateNote }) => {
  const [title, setTitle] = useState<string>('')
  const [body, setBody] = useState<string>('')
  
  const createNoteDialogRef = useRef<HTMLDialogElement>(null)

  useImperativeHandle(ref, () => ({
    show: () => createNoteDialogRef.current?.showModal()
  }))
  
  const handleTitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setTitle(value)
  }
  const handleBodyChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = event.target.value
    setBody(value)
  }
  const handleCreateNote = (event: React.SubmitEvent) => {
    event.preventDefault()
    onCreateNote(title, body)
    createNoteDialogRef.current!.close()
    resetCreateNoteForm()
  }
  const resetCreateNoteForm = () => {
    setTitle('')
    setBody('')
  }
  const handleCloseCreateNote = () => {
    createNoteDialogRef.current?.close()
    resetCreateNoteForm()
  }
  
  return (
    <Dialog
      ref={createNoteDialogRef}
      id="create-note-dialog"
      title="Создание заметки"
      actions={
        <Button
          form="create-note-form"
          danger
          filled>
          Создать
        </Button>
      }
      handleClose={handleCloseCreateNote}
      handleCancel={resetCreateNoteForm}>
      <form
        id="create-note-form"
        className="create-note-dialog__content"
        onSubmit={handleCreateNote}>
        <FormControl label="Название">
          <Input
            value={title}
            required
            onChange={handleTitleChange} />
        </FormControl>
        <FormControl label="Содержимое">
          <Textarea
            required
            value={body}
            onChange={handleBodyChange} />
        </FormControl>
      </form>
    </Dialog>
  )
}

export default CreateNoteDialog
