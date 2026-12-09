pub mod domain;
pub mod utils;

use domain::Note;
use std::{fs, path::PathBuf, time::Duration};
use tauri::{AppHandle, Emitter, Manager};
use tauri::menu::{MenuBuilder, SubmenuBuilder};
use utils::{app_data_file, current_timestamp};

const READ_DELAY: Duration = Duration::from_secs(2);

fn notes_file(app: &AppHandle) -> Result<PathBuf, String> {
    app_data_file(&app, "notes.json".to_string())
}

fn read_notes(app: &AppHandle) -> Result<Vec<Note>, String> {
    let path = notes_file(app)?;
    let json = fs::read_to_string(&path).map_err(|error| error.to_string())?;
    serde_json::from_str(&json).map_err(|error| error.to_string())
}

#[tauri::command]
async fn get_notes(app: AppHandle) -> Result<Vec<Note>, String> {
    tokio::time::sleep(READ_DELAY).await;
    read_notes(&app)
}

#[tauri::command]
async fn create_note(
    app: AppHandle,
    note_id: String,
    title: String,
    body: String,
) -> Result<(), String> {
    let mut notes = get_notes(app.clone()).await?;

    notes.push(Note {
        id: note_id,
        title,
        body,
        updated_at: current_timestamp()?,
    });

    write_notes(&app, &notes)
}

#[tauri::command]
async fn update_note(
    app: AppHandle,
    note_id: String,
    title: String,
    body: String,
) -> Result<(), String> {
    let mut notes = get_notes(app.clone()).await?;
    let now = current_timestamp()?;

    let note = notes
        .iter_mut()
        .find(|note| note.id == note_id)
        .ok_or_else(|| "Note not found".to_string())?;

    note.title = title;
    note.body = body;
    note.updated_at = now;

    write_notes(&app, &notes)
}

#[tauri::command]
async fn delete_note(app: AppHandle, note_id: String) -> Result<(), String> {
    let mut notes = get_notes(app.clone()).await?;
    notes.retain(|note| note.id != note_id);
    write_notes(&app, &notes)
}

fn init_notes_storage(app: &AppHandle) -> Result<(), Box<dyn std::error::Error>> {
    fs::create_dir_all(app.path().app_data_dir()?)?;

    let path = notes_file(app)?;
    if !path.exists() {
        fs::write(&path, "[]")?;
    }

    Ok(())
}

fn write_notes(app: &AppHandle, notes: &[Note]) -> Result<(), String> {
    let path = notes_file(app)?;
    let content = serde_json::to_string(notes).map_err(|error| error.to_string())?;
    fs::write(&path, content).map_err(|error| error.to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let app_handle = app.handle();
            let _ = init_notes_storage(&app_handle);
            let about_menu = SubmenuBuilder::new(app_handle, "About").build()?;
            let file_menu = SubmenuBuilder::new(app_handle, "File")
                .text("NEW_NOTE", "Новая заметка")
                .build()?;
            let menu = MenuBuilder::new(app_handle)
                .items(&[&about_menu, &file_menu])
                .build()?;

            app.set_menu(menu)?;
            app.on_menu_event(|app, event| {
                if event.id().0.as_str() == "NEW_NOTE" {
                    let _ = app.emit("on-create-note", ());
                }
            });
            Ok(())
        })
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(
            tauri::generate_handler![get_notes, create_note, update_note, delete_note]
        )
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
