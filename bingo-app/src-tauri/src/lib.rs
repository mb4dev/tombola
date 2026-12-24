// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
use std::{fs::{self, DirBuilder, File}, io::{self, Write}};
mod dto;
use std::env;

use tauri::{AppHandle, Manager};

const DIR_NAME : &str = "bingo_data";

#[tauri::command]
fn save(app: AppHandle,  dto: dto::PartitaDto) -> Result<(), String>{
    let base_dir = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?;

    // creo directory dove si trova l'eseguibile
    //let current_dir = env::current_exe().map_err(|e| e.to_string())?;//env::current_dir().unwrap();

    let dir_path = base_dir.join(DIR_NAME);
    println!("Salvataggio dati in: {:?}", dir_path);
    let mut builder = DirBuilder::new();
    builder.recursive(true);

    match builder.create(&dir_path)  {
        Ok(_) => {},
        Err(error) if error.kind() == io::ErrorKind::AlreadyExists => {}
        Err(error) => {
            eprintln!("Errore creazione cartella: {:?}", error.kind());
            return Err(error.to_string());
        }
    }
    println!("creazione cartella completata");

    //salvo file tmp 
    let json = serde_json::to_string_pretty(&dto).map_err(|e| e.to_string())?;
    println!("creazione json completata {:?}", json);
    
    let file_name = format!("{}.json", dto.id);
    let temp_file_name = format!("{}.tmp", file_name);
    
    let final_path = dir_path.join(file_name);
    let temp_path = dir_path.join(temp_file_name);

    let mut file = File::create(&temp_path).map_err(|e| e.to_string())?;


    file.write_all(json.as_bytes()).map_err(|e| e.to_string())?;
    file.sync_all().map_err(|e| e.to_string())?;
    
    //rinomino file .tmp -> .json
    fs::rename(&temp_path, &final_path).map_err(|e| e.to_string())?;

    return Ok(())
}




#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![save])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
