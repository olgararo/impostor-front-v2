import { useEffect } from "react";
import { socket } from "./socket";

export function WebSocketProvider({ children }: { children: React.ReactNode }) {

  useEffect(() => {
    socket.on("connect", () => {
      console.log("🟢 WebSocket conectado:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("🔴 WebSocket DESCONECTADO");
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
    };
  }, []);

  return <>{children}</>;
}
