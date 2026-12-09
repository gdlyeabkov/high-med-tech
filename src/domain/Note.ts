import { SerializedNote } from '~/domain/SerializedNote'
import { v4 } from 'uuid'

export class Note {
    id: string
    title: string
    body: string
    updatedAt: number

    constructor(id: string, title: string, body: string, updatedAt: number) {
        this.id = id
        this.title = title
        this.body = body
        this.updatedAt = updatedAt
    }

    static deserializeFromJSON(json: SerializedNote) {
        return new Note(json.id, json.title, json.body, json.updated_at)
    }

    static generateId() : string {
        return v4()
    }
}
