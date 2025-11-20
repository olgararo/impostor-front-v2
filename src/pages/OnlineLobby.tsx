import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Copy, Play } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

import { getRoomData, startOnlineGame } from "@/services/onlineLobbyService";
import { createRoom, joinRoom } from "@/services/roomService";
import { getCategories } from "@/services/wordService";

interface RoomData {
  code: string;
  players: { id: string; name: string }[];
  hostId: string;
}

export default function OnlineLobby() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const location = useLocation();

  // -------------------------------
  //   🔥 Recuperar datos seguros
  // -------------------------------
  const navState = location.state || {};

  const [playerName, setPlayerName] = useState(
    navState.playerName || localStorage.getItem("playerName") || null
  );

  const [roomCode, setRoomCode] = useState<string | null>(
    navState.roomCode || localStorage.getItem("roomCode") || null
  );

  const [playerId, setPlayerId] = useState<string | null>(
    navState.playerId || localStorage.getItem("playerId") || null
  );

  // -------------------------------
  //   Variables UI
  // -------------------------------
  const [room, setRoom] = useState<RoomData | null>(null);
  const [loading, setLoading] = useState(true);

  const [impostorCount, setImpostorCount] = useState("1");
  const [category, setCategory] = useState("todas");
  const [categories, setCategories] = useState<any[]>([]);

  const hasRun = useRef(false);

  // -------------------------------------------------------
  // 1️⃣ Pedir nombre si NO existe
  // -------------------------------------------------------
  // 1️⃣ Pedir nombre si NO existe
  if (!playerName) {
    return (
      <div className="min-h-screen p-4 flex items-center justify-center">
        <Card className="p-6 w-full max-w-md space-y-4">
          <h1 className="text-2xl font-bold text-center">Introduce tu nombre</h1>

          <Input
            placeholder="Tu nombre"
            value={playerName ?? ""}
            onChange={(e) => setPlayerName(e.target.value)}
            className="h-12 text-lg"
          />

          <Button
            className="w-full h-12"
            disabled={!playerName}
            onClick={() => {
              // 🔥 Guardamos el nombre del host SIEMPRE
              localStorage.setItem("playerName", playerName!);

              // Volvemos al lobby con state limpio
              navigate("/online-lobby", {
                replace: true,
                state: { playerName },
              });
            }}
          >
            Continuar
          </Button>
        </Card>
      </div>
    );
  }

  // -------------------------------------------------------
  // 2️⃣ Crear sala si NO existe
  // -------------------------------------------------------
  // 2️⃣ Crear sala si NO existe
  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    // Si ya existe → no crear otra
    if (roomCode) {
      setLoading(false);
      return;
    }

    const create = async () => {
      try {
        setLoading(true);

        // Crear sala
        const room = await createRoom();
        setRoomCode(room.code);
        localStorage.setItem("roomCode", room.code);

        // Unirse como host
        const join = await joinRoom(room.code, playerName!);
        setPlayerId(join.playerId);

        // 🔥 Guardar también playerId (MUY IMPORTANTE)
        localStorage.setItem("playerId", join.playerId);

      } catch (err) {
        toast({
          title: "Error",
          description: "No se pudo crear la sala",
          variant: "destructive",
        });
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    create();
  }, [playerName]);

  // -------------------------------------------------------
  // 3️⃣ Cargar categorías
  // -------------------------------------------------------
  useEffect(() => {
    const load = async () => {
      try {
        const cats = await getCategories();
        setCategories(cats);
      } catch {
        toast({
          title: "Error",
          description: "No se pudieron cargar las categorías",
        });
      }
    };
    load();
  }, []);

  // -------------------------------------------------------
  // 4️⃣ Polling de sala
  // -------------------------------------------------------
  useEffect(() => {
    if (!roomCode) return;

    const load = async () => {
      try {
        const data = await getRoomData(roomCode);
        setRoom(data);

        // 🔥 SI TU playerId AÚN NO EXISTE → LO GUARDAMOS DESDE BACKEND
        if (!playerId) {
          const me = data.players.find(p => p.name === playerName);
          if (me) {
            setPlayerId(me.id);
            localStorage.setItem("playerId", me.id);
          }
        }

      } catch {
        toast({
          title: "Error",
          description: "La sala se perdió",
          variant: "destructive",
        });
        navigate("/");
      }
    };

    load();
    const int = setInterval(load, 1500);
    return () => clearInterval(int);
  }, [roomCode]);

  // -------------------------------------------------------
  // 5️⃣ Loading
  // -------------------------------------------------------
  if (loading || !room) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Cargando...
      </div>
    );
  }

  // -------------------------------------------------------
  // 6️⃣ Host y reglas
  // -------------------------------------------------------
  const isHost = playerId === room.hostId;
  const canStart = room.players.length >= 4;

  // -------------------------------------------------------
  // 7️⃣ UI del lobby
  // -------------------------------------------------------
  return (
    <div className="min-h-screen p-4 max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <Button variant="ghost" onClick={() => navigate("/")}>
          <ArrowLeft className="mr-2" /> Volver
        </Button>
        <h1 className="text-3xl font-bold">Sala Online</h1>
        <div className="w-24" />
      </div>

      {/* Código */}
      <Card className="p-8 text-center">
        <h2 className="text-lg text-muted-foreground">Código:</h2>
        <p className="text-6xl font-bold">{room.code}</p>
        <Button
          onClick={() => {
            navigator.clipboard.writeText(room.code);
            toast({ title: "Código copiado" });
          }}
          className="mt-4"
        >
          <Copy className="mr-2" /> Copiar
        </Button>
      </Card>

      <div className="grid md:grid-cols-3 gap-6">

        {/* Jugadores */}
        <Card className="md:col-span-2 p-6 space-y-4">
          <h2 className="text-xl font-bold">Jugadores conectados</h2>

          <div className="grid grid-cols-2 gap-3">
            {room.players.map((p) => (
              <Card
                key={p.id}
                className={`p-4 ${p.id === room.hostId ? "border-primary border-2" : ""
                  }`}
              >
                {p.name}
                {p.id === room.hostId && (
                  <p className="text-xs text-primary">Host</p>
                )}
              </Card>
            ))}
          </div>
        </Card>

        {/* Configuración del host */}
        {isHost && (
          <Card className="p-6 space-y-4">
            <h2 className="text-xl font-bold">Configuración</h2>

            {/* Impostores */}
            <div>
              <Label>Número de impostores</Label>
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
            <div>
              <Label>Categoría</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas</SelectItem>
                  {categories.map((c) => (
                    <SelectItem key={c.name} value={c.name}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </Card>
        )}
      </div>

      {isHost ? (
        <Button
          disabled={!canStart}
          className="w-full h-14 text-lg"
          onClick={async () => {
            try {
              const result = await startOnlineGame(
                roomCode,
                parseInt(impostorCount),
                category
              );

              navigate("/role-assignment", { state: result });

            } catch {
              toast({
                title: "Error",
                description: "No se pudo iniciar la partida",
              });
            }
          }}
        >
          <Play className="mr-2" /> Iniciar Partida
        </Button>
      ) : (
        <p className="text-center text-muted-foreground">
          Esperando a que el host inicie…
        </p>
      )}
      {/* 🔵 BOTÓN NUEVA PARTIDA */}
      <Button
        variant="destructive"
        className="w-full h-14 text-lg mt-4"
        onClick={() => {
          // 🔥 1. Borrar todo lo relacionado con la sesión actual
          localStorage.removeItem("playerId");
          localStorage.removeItem("playerName");
          localStorage.removeItem("roomCode");

          // 🔥 2. Volver al menú principal
          navigate("/");

          // 🔥 3. Recargar para limpiar la memoria del componente
          setTimeout(() => window.location.reload(), 100);
        }}
      >
        Nueva Partida
      </Button>


    </div>
  );
}
