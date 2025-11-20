import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from "@/components/ui/select";

import { useNavigate } from "react-router-dom";
import { ArrowLeft, UserPlus, Trash2, Play } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import { createRoom, joinRoom } from "@/services/roomService";
import { startGame } from "@/services/gameService";

const LocalLobby = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // Lista visual de jugadores
  const [players, setPlayers] = useState<{ id: string; name: string }[]>([]);
  const [newPlayerName, setNewPlayerName] = useState("");

  // Código de sala generado por backend
  const [roomCode, setRoomCode] = useState<string | null>(null);

  // Configuración (SE ENVÍA AL BACKEND)
  const [impostorCount, setImpostorCount] = useState("1");
  const [category, setCategory] = useState("todas");

  // Crear sala si no existe
  const ensureRoomExists = async () => {
    if (roomCode) return roomCode;

    try {
      const room = await createRoom();
      setRoomCode(room.code);
      return room.code;
    } catch {
      toast({
        title: "Error",
        description: "No se pudo crear la sala",
        variant: "destructive"
      });
      return null;
    }
  };

  // Añadir jugador al backend
  const addPlayer = async () => {
    const trimmed = newPlayerName.trim();
    if (!trimmed) {
      toast({
        title: "Error",
        description: "Escribe un nombre válido",
        variant: "destructive"
      });
      return;
    }

    if (players.find((p) => p.name === trimmed)) {
      toast({
        title: "Error",
        description: "Ese nombre ya existe",
        variant: "destructive"
      });
      return;
    }

    const code = await ensureRoomExists();
    if (!code) return;

    try {
      const data = await joinRoom(code, trimmed); // { playerId }

      setPlayers([...players, { id: data.playerId, name: trimmed }]);
      setNewPlayerName("");

      toast({
        title: "Jugador añadido",
        description: `${trimmed} añadido correctamente`
      });
    } catch {
      toast({
        title: "Error",
        description: "No se pudo registrar el jugador en backend",
        variant: "destructive"
      });
    }
  };

  // Quitar jugador (solo UI)
  const removePlayer = (id: string) => {
    setPlayers(players.filter((p) => p.id !== id));
  };

  // Iniciar partida (backend asigna roles y palabra)
  const startLocalGame = async () => {
    if (players.length < 4) {
      toast({
        title: "Error",
        description: "Mínimo 4 jugadores",
        variant: "destructive"
      });
      return;
    }

    const code = await ensureRoomExists();
    if (!code) return;

    try {
      await startGame(code, parseInt(impostorCount), category);

      navigate("/role-assignment", {
        state: {
          roomCode: code,
          playerId: "host" // único móvil
        }
      });
    } catch {
      toast({
        title: "Error",
        description: "No se pudo iniciar la partida",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-background via-background to-primary/5">
      <div className="max-w-4xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/mode-selection")}>
            <ArrowLeft className="mr-2" /> Volver
          </Button>
          <h1 className="text-3xl font-bold">Partida (un solo dispositivo)</h1>
          <div className="w-24" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {/* Jugadores */}
          <Card className="md:col-span-2 p-6 space-y-6">
            <h2 className="text-2xl font-bold">Jugadores ({players.length})</h2>

            <div className="flex gap-2">
              <Input
                placeholder="Nombre"
                value={newPlayerName}
                onChange={(e) => setNewPlayerName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addPlayer()}
                className="h-12"
              />
              <Button onClick={addPlayer} size="lg">
                <UserPlus className="mr-2" /> Añadir
              </Button>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto">
              {players.length === 0 ? (
                <p className="text-center py-8 text-muted-foreground">Añade jugadores</p>
              ) : (
                players.map((p, index) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between p-4 bg-muted/50 border rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                        {index + 1}
                      </div>
                      {p.name}
                    </div>

                    <Button variant="ghost" size="icon" onClick={() => removePlayer(p.id)}>
                      <Trash2 className="text-destructive" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Configuración */}
          <Card className="p-6 space-y-6">

            <div>
              <h2 className="text-xl font-bold">Configuración</h2>
            </div>

            {/* Impostores */}
            <div className="space-y-2">
              <Label>Nº de impostores</Label>
              <Select value={impostorCount} onValueChange={setImpostorCount}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Categoría */}
            <div className="space-y-2">
              <Label>Categoría</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas</SelectItem>
                  <SelectItem value="animales">Animales</SelectItem>
                  <SelectItem value="comida">Comida</SelectItem>
                  <SelectItem value="objetos">Objetos</SelectItem>
                  <SelectItem value="lugares">Lugares</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Iniciar */}
            <Button
              onClick={startLocalGame}
              size="lg"
              className="w-full h-14 text-lg"
              disabled={players.length < 4}
            >
              <Play className="mr-2" /> Empezar Partida
            </Button>

          </Card>

        </div>
      </div>
    </div>
  );
};

export default LocalLobby;
