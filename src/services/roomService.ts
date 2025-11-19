import {api} from '../api/Client.js'


//Crear sala 
export async function createRoom() {
  const res = await api.post("/rooms/create");
  return res.data;
}

//Crear juego
export async function joinRoom(code: string, name: string) {
  const res = await api.post("/rooms/join", { code, name });
  return res.data;
}