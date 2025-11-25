import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate, useLocation } from "react-router-dom";
import { Users, Vote, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

// Servicios
import { vote, getResult, nextRound } from "@/services/gameService";
import { getOnlineRoles } from "@/services/roleService";
import { socket } from "@/socket";

interface PlayerRole {
  id: string;
  name: string;
  role: "impostor" | "ciudadano";
  word?: string;
}

const GamePlay = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  const { roomCode, playerId, mode } = location.state || {};

  const [players, setPlayers] = useState<PlayerRole[]>([]);
  const [votingPhase, setVotingPhase] = useState(false);
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [result, setResult] = useState<any>(null);


   useEffect(() => {
    // Solo nos interesa si estamos jugando online
    if (mode !== "online") return;

    const handleNextRound = (data: any) => {
      console.log("🔄 El host ha iniciado una nueva ronda", data);

      // Navegar automáticamente a la asignación de roles con los NUEVOS datos
      navigate("/role-assignment", {
        state: {
          ...data,       // Datos nuevos (impostores, palabra nueva, etc.)
          mode: "online",
          playerId,      // Mantenemos tu ID actual
          roomCode
        },
      });
    };

    // Escuchar el evento
    socket.on("game-started", handleNextRound);

    // Limpiar el evento al salir
    return () => {
      socket.off("game-started", handleNextRound);
    };
  }, [mode, navigate, playerId, roomCode]);

  // ------------------------------------------------------
  // 1. Cargar estado desde backend si estamos ONLINE
  // ------------------------------------------------------
  useEffect(() => {
    if (!roomCode) {
      navigate("/");
      return;
    }

    const load = async () => {
      try {
        const data = await getOnlineRoles(roomCode);
        setPlayers(data.players);
      } catch {
        toast({
          title: "Error",
          description: "No se pudo cargar la partida",
          variant: "destructive",
        });
        navigate("/");
      }
    };

    load();
    const interval = setInterval(load, 1500);
    return () => clearInterval(interval);

  }, [roomCode]);

  // ------------------------------------------------------
  // 2. Iniciar votación
  // ------------------------------------------------------
  const startVoting = () => {
    setVotingPhase(true);

    const init: Record<string, number> = {};
    players.forEach((p) => (init[p.id] = 0));
    setVotes(init);
  };

  // ------------------------------------------------------
  // 3. Registrar voto
  // ------------------------------------------------------
  const votePlayer = async (targetId: string) => {

    // 🟣 MODO UN SOLO MÓVIL → no hay backend en el voto
    if (mode === "single-device") {
      setVotes(prev => ({
        ...prev,
        [targetId]: prev[targetId] + 1,
      }));
      return;
    }

    // 🔵 MODO ONLINE → backend registra voto
    try {
      await vote(roomCode, playerId, targetId);

      setVotes(prev => ({
        ...prev,
        [targetId]: prev[targetId] + 1,
      }));
    } catch {
      toast({
        title: "Error",
        description: "No se pudo registrar el voto",
        variant: "destructive",
      });
    }
  };

  // ------------------------------------------------------
  // 4. Finalizar votación
  // ------------------------------------------------------
  const finishVoting = async () => {

    // 🟣 single-device → frontend calcula resultado
    if (mode === "single-device") {

      const max = Math.max(...Object.values(votes));
      const eliminated = Object.entries(votes).find(([_, v]) => v === max)?.[0];
      const eliminatedPlayer = players.find(p => p.id === eliminated);

      const winner =
        eliminatedPlayer?.role === "impostor" ? "ciudadanos" : "impostores";

      setResult({
        eliminatedPlayerId: eliminatedPlayer?.id,
        winner,
      });

      return;
    }

    // 🔵 ONLINE → backend decide resultado
    try {
      const res = await getResult(roomCode);
      setResult(res);
    } catch {
      toast({
        title: "Error",
        description: "No se pudo obtener el resultado",
        variant: "destructive",
      });
    }
  };

  // ------------------------------------------------------
  // 5. Pantalla de resultado
  // ------------------------------------------------------
  if (result) {
    const eliminated = players.find(p => p.id === result.eliminatedPlayerId);
    const impostors = players.filter(p => p.role === "impostor");
    const citizens = players.filter(p => p.role === "ciudadano");

    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="p-8 space-y-6 max-w-xl w-full text-center">

          <h1 className="text-4xl font-bold">¡Fin de la ronda!</h1>

          <p className="text-2xl font-semibold">
            {result.winner === "ciudadanos"
              ? "Ganan los Ciudadanos"
              : "Ganan los Impostores"}
          </p>

          <p className="text-muted-foreground">
            Eliminado: <strong>{eliminated?.name}</strong>
          </p>

          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4 bg-destructive/10">
              <h3 className="font-bold">Impostores</h3>
              {impostors.map(p => <p key={p.id}>{p.name}</p>)}
            </Card>

            <Card className="p-4 bg-primary/10">
              <h3 className="font-bold">Ciudadanos</h3>
              {citizens.map(p => <p key={p.id}>{p.name}</p>)}
              <p className="text-xs mt-2">Palabra: <strong>{citizens[0]?.word}</strong></p>
            </Card>
          </div>

          {/* BOTÓN NUEVA RONDA */}
          <Button
  onClick={() =>
    navigate("/round-setup", {
      state: {
        roomCode,
        mode,
        playerId,
        players,
      },
    })
  }
  className="w-full h-14 text-lg"
>
  <RotateCcw className="mr-2" />
  Configurar nueva ronda
</Button>

        </Card>
      </div>
    );
  }

  // ------------------------------------------------------
  // 6. UI principal
  // ------------------------------------------------------
  return (
    <div className="min-h-screen p-4 space-y-6 max-w-4xl mx-auto">

      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Ronda actual</h1>
        <Badge>{players.length} jugadores</Badge>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Jugadores</h2>

        <div className="grid md:grid-cols-3 gap-3">
          {players.map(p => (
            <div key={p.id} className="p-3 border rounded-md flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              {p.name}
            </div>
          ))}
        </div>
      </Card>

      {!votingPhase && (
        <Card className="p-6 space-y-4">
          <p className="text-muted-foreground">
            Hablad entre vosotros antes de votar.
          </p>

          <Button onClick={startVoting} className="w-full h-14 text-lg">
            <Vote className="mr-2" /> Iniciar votación
          </Button>
        </Card>
      )}

      {votingPhase && (
        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-bold">Votación</h2>

          <div className="grid md:grid-cols-2 gap-3">
            {players.map(p => (
              <Button
                key={p.id}
                onClick={() => votePlayer(p.id)}
                variant="outline"
                className="flex justify-between px-4 py-3"
              >
                {p.name}
                <Badge>{votes[p.id] || 0} votos</Badge>
              </Button>
            ))}
          </div>

          <Button
            disabled={Object.values(votes).every(v => v === 0)}
            onClick={finishVoting}
            className="w-full h-14 text-lg"
          >
            Finalizar votación
          </Button>
        </Card>
      )}
    </div>
  );
};

export default GamePlay;
