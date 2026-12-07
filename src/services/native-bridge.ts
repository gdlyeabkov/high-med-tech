import { invoke } from '@tauri-apps/api/core'
import { Menu, MenuItemOptions, Submenu } from '@tauri-apps/api/menu'

export class NativeBridge {
    getNotes() : Promise<string> {
        return invoke<string>('get_notes')
    }

    createNote(title: string, body: string) : Promise<void> {
        return invoke<void>('create_note', { title, body })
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

    async createMenu(fileMenuItems: MenuItemOptions[]) {
        const menu = await Menu.new({
            items: [
                await Submenu.new({ text: 'About', items: [] }),
                await Submenu.new({ text: 'File', items: fileMenuItems })
            ]
        })
        menu.setAsAppMenu()
    }
}
