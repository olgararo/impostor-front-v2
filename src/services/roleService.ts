import {api} from '../api/Client.js'

// export const getOnlineRoles = async (roomCode: string) => {
//   const res = await api.get(`/game/roles/${roomCode}`);
//   return res.data; 
// };
export const getOnlineRoles = async (roomCode: string) => {
  const res = await api.get(`/game/roles/${roomCode}`);
  return res.data; 
};