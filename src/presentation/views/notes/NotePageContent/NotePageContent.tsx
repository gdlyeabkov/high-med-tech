import './NotePageContent.css'
import NoteList from '~/presentation/views/notes/NoteList'
import NoteEditor from '~/presentation/views/notes/NoteEditor'
import { selectedNoteAtom } from '~/store/note'
import clsx from 'clsx'
import { useAtomValue } from 'jotai'

const NotePageContent: React.FC = () => {
  const selectedNote = useAtomValue(selectedNoteAtom)

  return (
    <main className="note-page-content">
      <NoteList
        className={
          clsx('note-page-content__note-list', selectedNote ? '_minimized' : '_expanded')
        } />
      <NoteEditor selectedNote={selectedNote} />
    </main>
  )
}

export default NotePageContent
