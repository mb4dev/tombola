use serde::{Serialize, Deserialize};


#[derive(Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PartitaDto {
    pub id: String,
    pub estratti: Vec<u8>,
    pub terminata: bool,
    pub premi: Vec<String>
}
