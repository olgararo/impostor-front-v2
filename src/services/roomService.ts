import {api} from '../api/Client.js'


//Crear sala 
export async function createRoom() {
  const res = await api.post("/rooms/create");
  return res.data;
}

//Crear juego
export async function joinRoom(code: string, name: string) {
  const res = await api.post("/rooms/join", { code, name });
  // El back devuelve { player: { id, name } } y las pantallas usan playerId
  return { ...res.data, playerId: res.data.player.id };
}