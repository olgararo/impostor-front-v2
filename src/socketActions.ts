import { socket } from "./socket";

export function joinRoomSocket(roomCode: string, playerName: string) {
  socket.emit("join-room", roomCode, playerName);
}

export function onPlayerJoined(callback: (player: any) => void) {
  socket.on("player-joined", (player) => {
    callback({
      id: player.id,
      name: player.name
    });
  });
}

export function offPlayerJoined() {
  socket.off("player-joined");
}
