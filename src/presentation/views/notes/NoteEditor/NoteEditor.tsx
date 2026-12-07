import './NoteEditor.css'
import { Note } from '~/domain/Note'
import FormControl from '~/presentation/components/FormControl'
import Input from '~/presentation/components/Input'
import Textarea from '~/presentation/components/Textarea'
import { notificationAtom } from '~/store/app'
import { bodyAtom, titleAtom, updateNoteAtom } from '~/store/note'
import { updateNotesAtom } from '~/store/notes'
import { useAtom, useSetAtom } from 'jotai'
import debounce from 'lodash.debounce'
import { useCallback, useEffect, useRef } from 'react'
import { listen, TauriEvent } from '@tauri-apps/api/event'

const NoteEditor: React.FC<{ selectedNote: Note | null }> =
  ({ selectedNote }) => {
    const [title, setTitle] = useAtom(titleAtom)
    const [body, setBody] = useAtom(bodyAtom)

    const setNotification = useSetAtom(notificationAtom)
    const updateNote = useSetAtom(updateNoteAtom)
    const updateNotes = useSetAtom(updateNotesAtom)
    
    useEffect(() => () => scheduleEditting.cancel(), [selectedNote])
    useEffect(() => {
      if (!selectedNote) return

      const handleBeforeUnload = () => updateNote(setNotification, handleUpdateNotes, selectedNote)
      const task = listen(TauriEvent.WINDOW_CLOSE_REQUESTED, handleBeforeUnload)

      return () => {
        task.then(unlisten => unlisten())
      }
    }, [selectedNote, title, body])

    const formRef = useRef<HTMLFormElement>(null)

    const scheduleEditting = useCallback(
      debounce((selectedNote: Note) => handleSubmit(selectedNote), 5000),
      []
    )

    const handleUpdateNotes = () => updateNotes(setNotification)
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
      if (formRef.current?.reportValidity())
        updateNote(setNotification, handleUpdateNotes, selectedNote!)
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
