import { invoke } from '@tauri-apps/api/core'
import { listen } from '@tauri-apps/api/event'
import { SerializedNote } from '~/domain/SerializedNote'

export class NativeBridge {
    getNotes() : Promise<SerializedNote[]> {
        return invoke<SerializedNote[]>('get_notes')
    }

    createNote(id: string, title: string, body: string) : Promise<void> {
        return invoke<void>(
            'create_note',
            {
                noteId: id,
                title,
                body,
            }
        )
    }

    updateNote(noteId: string, title: string, body: string) : Promise<void> {
        return invoke<void>('update_note', {
            noteId,
            title,
            body,
        })
    }

    deleteNote(noteId: string) : Promise<void> {
        return invoke<void>('delete_note', { noteId })
    }

    createMenu(onCreateNote: () => void) {
        listen('on-create-note', onCreateNote)
    }
}
