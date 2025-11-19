import {api} from '../api/Client.js'


export const getRoomData = async (roomCode: string) => {
  const res = await api.get(`/rooms/${roomCode}`);
  return res.data;
};

export const startOnlineGame = async (roomCode: string, numImpostors: number, category: string) => {
  // Asegúrate de que el backend esté esperando estos tres en el body
  const res = await api.post(`/game/start`, { roomCode, numImpostors, category });
  return res.data;
};