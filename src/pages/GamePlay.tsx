import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate, useLocation } from "react-router-dom";
import { Users, Vote, Trophy, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

interface PlayerRole {
  name: string;
  role: "impostor" | "ciudadano";
  word?: string;
}

interface LocationState {
  players: PlayerRole[];
  category: string;
}

const GamePlay = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const state = location.state as LocationState;

  const [currentRound, setCurrentRound] = useState(1);
  const [votingPhase, setVotingPhase] = useState(false);
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [gameEnded, setGameEnded] = useState(false);
  const [winner, setWinner] = useState<"impostores" | "ciudadanos" | null>(null);

  if (!state || !state.players) {
    toast({
      title: "Error",
      description: "No hay datos de la partida",
      variant: "destructive",
    });
    navigate("/local-lobby");
    return null;
  }

  const impostors = state.players.filter((p) => p.role === "impostor");
  const citizens = state.players.filter((p) => p.role === "ciudadano");

  const handleStartVoting = () => {
    setVotingPhase(true);
    const initialVotes: Record<string, number> = {};
    state.players.forEach((player) => {
      initialVotes[player.name] = 0;
    });
    setVotes(initialVotes);
  };

  const handleVote = (playerName: string) => {
    setVotes({
      ...votes,
      [playerName]: (votes[playerName] || 0) + 1,
    });
    toast({
      title: "Voto registrado",
      description: `Voto para ${playerName}`,
    });
  };

  const handleEndVoting = () => {
    const maxVotes = Math.max(...Object.values(votes));
    const mostVoted = Object.entries(votes)
      .filter(([_, count]) => count === maxVotes)
      .map(([name, _]) => name);

    if (mostVoted.length > 1) {
      toast({
        title: "Empate",
        description: "Hay un empate. Discutan y vuelvan a votar.",
      });
      setVotingPhase(false);
      setCurrentRound(currentRound + 1);
      return;
    }

    const eliminatedPlayer = state.players.find((p) => p.name === mostVoted[0]);
    
    if (eliminatedPlayer?.role === "impostor") {
      setWinner("ciudadanos");
      setGameEnded(true);
      toast({
        title: "¡Juego terminado!",
        description: "Los ciudadanos han ganado. El impostor fue descubierto.",
      });
    } else {
      setWinner("impostores");
      setGameEnded(true);
      toast({
        title: "¡Juego terminado!",
        description: "Los impostores han ganado. Eliminaron a un ciudadano.",
        variant: "destructive",
      });
    }
  };

  if (gameEnded && winner) {
    return (
      <div className="min-h-screen p-4 bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center">
        <Card className="p-8 max-w-2xl w-full space-y-6 animate-in fade-in-50 duration-700">
          <div className="text-center space-y-6">
            <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
              <Trophy className="w-12 h-12 text-primary" />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-4xl font-bold">¡Juego Terminado!</h1>
              <p className="text-2xl font-semibold text-primary">
                {winner === "ciudadanos" ? "Los Ciudadanos Ganan" : "Los Impostores Ganan"}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-left">
              <Card className="p-4 bg-destructive/10">
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span className="text-destructive">Impostores</span>
                </h3>
                <div className="space-y-1">
                  {impostors.map((impostor) => (
                    <p key={impostor.name} className="text-sm">
                      {impostor.name}
                    </p>
                  ))}
                </div>
              </Card>

              <Card className="p-4 bg-primary/10">
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span className="text-primary">Ciudadanos</span>
                </h3>
                <div className="space-y-1">
                  {citizens.map((citizen) => (
                    <p key={citizen.name} className="text-sm">
                      {citizen.name}
                    </p>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Palabra: <span className="font-bold">{citizens[0]?.word}</span>
                </p>
              </Card>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => navigate("/local-lobby")}
              size="lg"
              className="flex-1 h-14 text-lg font-bold"
            >
              <RotateCcw className="mr-2 h-5 w-5" />
              Nueva Partida
            </Button>
            <Button
              onClick={() => navigate("/")}
              size="lg"
              variant="secondary"
              className="flex-1 h-14 text-lg font-bold"
            >
              Volver al Inicio
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-background via-background to-primary/5">
      <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in-50 duration-700">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Ronda {currentRound}</h1>
              <p className="text-sm text-muted-foreground">
                {state.players.length} jugadores
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="text-lg px-4 py-2">
            {impostors.length} {impostors.length === 1 ? "Impostor" : "Impostores"}
          </Badge>
        </div>

        {/* Players List */}
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Jugadores en la Partida</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {state.players.map((player, index) => (
              <div
                key={player.name}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border hover:border-primary transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                  {index + 1}
                </div>
                <span className="font-medium">{player.name}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Game Instructions */}
        {!votingPhase && (
          <Card className="p-6 space-y-4">
            <h2 className="text-xl font-bold">¿Cómo Jugar?</h2>
            <div className="space-y-3 text-sm">
              <p>
                <strong>1. Discusión:</strong> Cada jugador describe la palabra sin decirla
                directamente. Los impostores deben intentar deducir cuál es.
              </p>
              <p>
                <strong>2. Preguntas:</strong> Hagan preguntas para descubrir quién no conoce
                la palabra.
              </p>
              <p>
                <strong>3. Votación:</strong> Cuando estén listos, voten para eliminar al
                sospechoso.
              </p>
            </div>
            <Button onClick={handleStartVoting} size="lg" className="w-full h-14 text-lg font-bold">
              <Vote className="mr-2 h-5 w-5" />
              Iniciar Votación
            </Button>
          </Card>
        )}

        {/* Voting Phase */}
        {votingPhase && (
          <Card className="p-6 space-y-4">
            <h2 className="text-xl font-bold">Votación</h2>
            <p className="text-sm text-muted-foreground">
              Cada jugador vota por quién cree que es el impostor
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {state.players.map((player) => (
                <Button
                  key={player.name}
                  onClick={() => handleVote(player.name)}
                  variant="outline"
                  className="h-auto p-4 flex justify-between items-center"
                >
                  <span className="font-medium">{player.name}</span>
                  <Badge variant="secondary">{votes[player.name] || 0} votos</Badge>
                </Button>
              ))}
            </div>
            <Button
              onClick={handleEndVoting}
              size="lg"
              className="w-full h-14 text-lg font-bold"
              disabled={Object.values(votes).every((v) => v === 0)}
            >
              Finalizar Votación
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
};

export default GamePlay;
