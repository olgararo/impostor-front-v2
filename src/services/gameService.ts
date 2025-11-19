import {api} from '../api/Client.js'

// iniciar partida
export async function startGame(roomCode: string, numImpostors = 1, category: string = "todas") {
  const res = await api.post("/game/start", { roomCode, numImpostors,category });
  return res.data;
}

// Obtener palabra (real o fake)
export async function getWord(roomCode: string, playerId: string) {
  const res = await api.post("/game/word", { roomCode, playerId });
  return res.data;
}

//  Votar jugador
export async function vote(roomCode: string, voterId: string, targetId: string) {
  const res = await api.post("/game/vote", { roomCode, voterId, targetId });
  return res.data;
}

// . Calcular resultado de la ronda
export async function getResult(roomCode: string) {
  const res = await api.post("/game/result", { roomCode });
  return res.data;
}

//  Iniciar la siguiente ronda
export async function nextRound(roomCode: string) {
  const res = await api.post("/game/next-round", { roomCode });
  return res.data;
}

//  Finalizar la partida (resumen final)
export async function endGame(roomCode: string) {
  const res = await api.post("/game/end", { roomCode });
  return res.data;
}

// . Reset TOTAL de partida (borrar historial)
export async function resetGameTotal(roomCode: string) {
  const res = await api.post("/game/reset-total", { roomCode });
  return res.data;
}