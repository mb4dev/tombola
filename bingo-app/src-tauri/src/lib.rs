// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
use std::{fs::{self, DirBuilder, File}, io::{self, Write}, path::PathBuf};
mod dto;
use std::env;

use tauri::{AppHandle, Manager};

use crate::dto::PartitaDto;

const DIR_NAME : &str = "bingo_data";

fn get_directory(app: AppHandle) -> Result<PathBuf, String> {
    let base_dir = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?;

    let dir_path = base_dir.join(DIR_NAME);
    return Ok(dir_path)
}

#[tauri::command]
fn save(app: AppHandle,  dto: dto::PartitaDto) -> Result<(), String>{

    let dir_path = get_directory(app)?;
    // creo directory dove si trova l'eseguibile
    //let current_dir = env::current_exe().map_err(|e| e.to_string())?;//env::current_dir().unwrap();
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


#[tauri::command]
fn load(app: AppHandle) -> Result<PartitaDto, String> {
    let dir_path = get_directory(app)?;

    if !dir_path.exists() {
        return Err("Nessuna partita salvata".into());
    }

    let mut ultimo_file = None;
    let mut ultima_data = None;


    for entry in fs::read_dir(&dir_path).map_err(|e| e.to_string())? {
        let entry = entry.map_err(|e| e.to_string())?;

        let path = entry.path();


        if path.extension().and_then(|e| e.to_str()) != Some("json") {
            continue;
        }


        let metadata = fs::metadata(&path)
            .map_err(|e| e.to_string())?;

        let modificato = metadata
            .modified()
            .map_err(|e| e.to_string())?;


        if ultima_data.is_none() || modificato > ultima_data.unwrap() {
            ultima_data = Some(modificato);
            ultimo_file = Some(path);
        }
    }


    let file_path = ultimo_file
        .ok_or("Nessun file partita trovato")?;


    let content = fs::read_to_string(file_path)
        .map_err(|e| e.to_string())?;


    let partita: PartitaDto =
        serde_json::from_str(&content)
            .map_err(|e| e.to_string())?;

    Ok(partita)
}


// #[cfg_attr(mobile, tauri::mobile_entry_point)]
// pub fn run() {
//     tauri::Builder::default()
//         .plugin(tauri_plugin_opener::init())
//         .invoke_handler(tauri::generate_handler![save, load])
//         .run(tauri::generate_context!())
//         .expect("error while running tauri application");
// }



#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        // .setup(|app| {
        //     let window = app.get_webview_window("main").unwrap();

        //     window.open_devtools();

        //     Ok(())
        // })
        .invoke_handler(tauri::generate_handler![save, load])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
