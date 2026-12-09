import './NoteEditor.css'
import { Note } from '~/domain/Note'
import FormControl from '~/presentation/components/FormControl'
import Input from '~/presentation/components/Input'
import Textarea from '~/presentation/components/Textarea'
import { notificationAtom } from '~/store/app'
import { bodyAtom, titleAtom, updateNoteAtom } from '~/store/note'
import { addOperationOwnerAtom, checkLastOperationOwnerAtom } from '~/store/note-operations'
import { getNotesAtom } from '~/store/notes'
import { useAtom, useSetAtom } from 'jotai'
import debounce from 'lodash.debounce'
import { useCallback, useEffect, useRef } from 'react'
import { listen, TauriEvent } from '@tauri-apps/api/event'

const NoteEditor: React.FC<{ selectedNote: Note | null }> =
  ({ selectedNote }) => {
    const [title, setTitle] = useAtom(titleAtom)
    const [body, setBody] = useAtom(bodyAtom)

    const checkLastOperationOwner = useSetAtom(checkLastOperationOwnerAtom)
    const getNotes = useSetAtom(getNotesAtom)
    const setNotification = useSetAtom(notificationAtom)
    const updateNote = useSetAtom(updateNoteAtom)
    const addOperationOwner = useSetAtom(addOperationOwnerAtom)
    
    useEffect(() => () => scheduleEditting.cancel(), [selectedNote])
    useEffect(() => {
      if (!selectedNote) return

      const handleBeforeUnload = () => onUpdateNote(selectedNote)
      const task = listen(TauriEvent.WINDOW_CLOSE_REQUESTED, handleBeforeUnload)

      return () => {
        task.then(unlisten => unlisten())
      }
    }, [selectedNote, title, body])

    const formRef = useRef<HTMLFormElement>(null)

    const scheduleEditting = useCallback(
      debounce((selectedNote: Note) => handleSubmit(selectedNote), 1000),
      []
    )

    const onUpdateNote = (selectedNote: Note) =>
      updateNote(setNotification, addOperationOwner, handleUpdateNotes, selectedNote)
    const handleUpdateNotes = (operationOwner: string) =>
      getNotes(
        setNotification,
        () => checkLastOperationOwner(operationOwner)
      )
    const handleTitleChange =
      (event: React.ChangeEvent<HTMLInputElement>, selectedNote: Note) => {
        const value = event.target.value
        setTitle(value)
        scheduleEditting(selectedNote)
      }
    const handleBodyChange =
      (event: React.ChangeEvent<HTMLTextAreaElement>, selectedNote: Note) => {
        const value = event.target.value
        setBody(value)
        scheduleEditting(selectedNote)
      }
    const handleSubmit = (selectedNote: Note) => {
      if (formRef.current?.reportValidity()) onUpdateNote(selectedNote)
    }

    if (!selectedNote) return <></>

    return (
      <form ref={formRef} className="note-editor">
        <FormControl label="Название">
          <Input
            required
            value={title}
            onChange={event => handleTitleChange(event, selectedNote)} />
        </FormControl>
        <FormControl label="Содержимое">
          <Textarea
            required
            value={body}
            onChange={event => handleBodyChange(event, selectedNote)} />
        </FormControl>
      </form>
    )
  }

export default NoteEditor
