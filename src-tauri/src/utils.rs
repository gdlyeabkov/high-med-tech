use std::path::PathBuf;
use std::time::{SystemTime, UNIX_EPOCH};
use tauri::Manager;

pub fn app_data_file(app: &tauri::AppHandle, file: String) ->
    Result<PathBuf, String> {
        let mut path = app
            .path()
            .app_data_dir()
            .map_err(|error| error.to_string())?;
        path.push(file);
        Ok(path)
    }

pub fn current_timestamp() -> Result<u64, String> {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|date| date.as_secs())
        .map_err(|error| error.to_string())
}
