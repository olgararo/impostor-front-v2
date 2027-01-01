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
import { getRoomData } from "@/services/onlineLobbyService";
import { socket } from "@/socket";

interface PlayerRole {
  id: string;
  name: string;
  role: "impostor" | "ciudadano";
  word?: string;
  isEliminated: boolean;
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
  const [myVote, setMyVote] = useState<string | null>(null);
  const [hostId, setHostId] = useState<string | null>(null);

  const isOnline = mode === "online";
  // Solo el host (o el móvil único) cierra votaciones y avanza de ronda
  const isHost = !isOnline || playerId === hostId;
  const alivePlayers = players.filter((p) => !p.isEliminated);
  const amEliminated = isOnline && !!players.find((p) => p.id === playerId)?.isEliminated;
  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  useEffect(() => {
    if (!isOnline || !roomCode) return;
    getRoomData(roomCode).then((room) => setHostId(room.hostId)).catch(() => {});
  }, [isOnline, roomCode]);

  // Aplica la respuesta de /game/result
  const applyResult = (res: any) => {
    setMyVote(null);
    setVotes({});
    if (res.tie) {
      toast({ title: "Empate", description: "Nadie sale. Volved a votar." });
      return;
    }
    setResult(res);
  };


   useEffect(() => {
    // Solo nos interesa si estamos jugando online
    if (mode !== "online") return;

    const handleNextRound = (data: any) => {
      // El resultado de la votación viaja por el mismo canal del back
      if (data.type === "vote-result") {
        applyResult(data.result);
        return;
      }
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
  // 2. Votación
  // ------------------------------------------------------
  const showError = (error: any, fallback: string) =>
    toast({
      title: "Error",
      description: error?.response?.data?.error || fallback,
      variant: "destructive",
    });

  const votePlayer = async (targetId: string) => {
    // Un solo móvil: se cuentan las manos, como máximo una por jugador vivo
    if (!isOnline) {
      if (totalVotes >= alivePlayers.length) return;
      setVotes((prev) => ({ ...prev, [targetId]: (prev[targetId] || 0) + 1 }));
      return;
    }

    // Online: cada jugador tiene un voto y puede cambiarlo
    try {
      await vote(roomCode, playerId, targetId);
      setMyVote(targetId);
    } catch (error) {
      showError(error, "No se pudo registrar el voto");
    }
  };

  const finishVoting = async () => {
    try {
      if (!isOnline) {
        // El back necesita saber quién vota: asignamos cada mano a un jugador vivo
        const targets = Object.entries(votes).flatMap(([id, n]) => Array<string>(n).fill(id));
        for (const [i, targetId] of targets.entries()) {
          await vote(roomCode, alivePlayers[i].id, targetId);
        }
      }

      const res = await getResult(roomCode);
      if (isOnline) {
        socket.emit("start-game", roomCode, { type: "vote-result", result: res });
      } else {
        applyResult(res);
      }
    } catch (error) {
      showError(error, "No se pudo obtener el resultado");
    }
  };

  // Siguiente ronda: mismos impostores, palabra nueva
  const continueGame = async () => {
    try {
      const data = await nextRound(roomCode);
      if (isOnline) {
        socket.emit("start-game", roomCode, data); // navega todo el mundo
      } else {
        navigate("/role-assignment", { state: { roomCode, mode: "single-device" } });
      }
    } catch (error) {
      showError(error, "No se pudo iniciar la siguiente ronda");
    }
  };

  // ------------------------------------------------------
  // 3. Pantalla de resultado
  // ------------------------------------------------------
  if (result) {
    const eliminated = players.find((p) => p.id === result.eliminatedPlayerId);
    const impostors = players.filter((p) => p.role === "impostor");
    const citizens = players.filter((p) => p.role === "ciudadano");

    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="p-8 space-y-6 max-w-xl w-full text-center">
          <h1 className="text-4xl font-bold">
            {result.winner ? "¡Fin de la partida!" : "¡Fin de la ronda!"}
          </h1>

          <p className="text-muted-foreground">
            Eliminado: <strong>{eliminated?.name}</strong>
          </p>

          {result.winner ? (
            <>
              <p className="text-2xl font-semibold">
                {result.winner === "crewmates" ? "Ganan los Ciudadanos" : "Ganan los Impostores"}
              </p>
              {/* Los roles solo se revelan al terminar la partida */}
              <div className="grid grid-cols-2 gap-3">
                <Card className="p-4 bg-destructive/10">
                  <h3 className="font-bold">Impostores</h3>
                  {impostors.map((p) => <p key={p.id}>{p.name}</p>)}
                </Card>
                <Card className="p-4 bg-primary/10">
                  <h3 className="font-bold">Ciudadanos</h3>
                  {citizens.map((p) => <p key={p.id}>{p.name}</p>)}
                  <p className="text-xs mt-2">Palabra: <strong>{citizens[0]?.word}</strong></p>
                </Card>
              </div>
            </>
          ) : (
            <p className="text-xl">La partida sigue con {result.alivePlayers.length} jugadores</p>
          )}

          {!isHost ? (
            <p className="text-muted-foreground">Esperando al host…</p>
          ) : result.winner ? (
            <Button
              onClick={() => navigate("/round-setup", { state: { roomCode, mode, playerId } })}
              className="w-full h-14 text-lg"
            >
              <RotateCcw className="mr-2" /> Configurar nueva partida
            </Button>
          ) : (
            <Button onClick={continueGame} className="w-full h-14 text-lg">
              <RotateCcw className="mr-2" /> Siguiente ronda
            </Button>
          )}
        </Card>
      </div>
    );
  }

  // ------------------------------------------------------
  // 4. UI principal
  // ------------------------------------------------------
  return (
    <div className="min-h-screen p-4 space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Ronda actual</h1>
        <Badge>{alivePlayers.length} jugadores vivos</Badge>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Jugadores</h2>
        <div className="grid md:grid-cols-3 gap-3">
          {players.map((p) => (
            <div
              key={p.id}
              className={`p-3 border rounded-md flex items-center gap-2 ${p.isEliminated ? "opacity-40 line-through" : ""}`}
            >
              <Users className="w-4 h-4 text-primary" />
              {p.name}
            </div>
          ))}
        </div>
      </Card>

      {!votingPhase ? (
        <Card className="p-6 space-y-4">
          <p className="text-muted-foreground">Hablad entre vosotros antes de votar.</p>
          <Button onClick={() => setVotingPhase(true)} className="w-full h-14 text-lg">
            <Vote className="mr-2" /> Iniciar votación
          </Button>
        </Card>
      ) : (
        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-bold">Votación</h2>
          {amEliminated && <p className="text-muted-foreground">Estás eliminado: no puedes votar.</p>}

          <div className="grid md:grid-cols-2 gap-3">
            {alivePlayers.map((p) => (
              <Button
                key={p.id}
                disabled={amEliminated}
                onClick={() => votePlayer(p.id)}
                variant={myVote === p.id ? "default" : "outline"}
                className="flex justify-between px-4 py-3"
              >
                {p.name}
                {!isOnline && <Badge>{votes[p.id] || 0} votos</Badge>}
              </Button>
            ))}
          </div>

          {!isOnline && (
            <Button variant="ghost" onClick={() => setVotes({})} className="w-full">
              Borrar votos
            </Button>
          )}

          {isHost ? (
            <Button
              disabled={!isOnline && totalVotes === 0}
              onClick={finishVoting}
              className="w-full h-14 text-lg"
            >
              Finalizar votación
            </Button>
          ) : (
            <p className="text-center text-muted-foreground">El host cerrará la votación.</p>
          )}
        </Card>
      )}
    </div>
  );
};

export default GamePlay;
