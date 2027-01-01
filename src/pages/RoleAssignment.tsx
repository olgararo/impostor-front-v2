import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import { getOnlineRoles } from "@/services/roleService";

interface PlayerRole {
  id: string;
  name: string;
  role: "impostor" | "ciudadano";
  word?: string;
  isEliminated: boolean;
}

const RoleAssignment = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const location = useLocation();

  const { roomCode, playerId, mode, playerName } = location.state || {};

  const [players, setPlayers] = useState<PlayerRole[]>([]);
  const [startingPlayerId, setStartingPlayerId] = useState<string | null>(null); // 👈 Estado para el ID
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showRole, setShowRole] = useState(false);
  const [finished, setFinished] = useState(false);
  const [loading, setLoading] = useState(true);

  // ---------------------------------------------------
  // 1️⃣ Cargar datos (incluido quién empieza)
  // ---------------------------------------------------
  useEffect(() => {
    if (!roomCode) {
      navigate("/");
      return;
    }

    const fetchRoles = async () => {
      try {
        const data = await getOnlineRoles(roomCode);
        // En un solo móvil, los eliminados ya no ven palabra
        setPlayers(
          mode === "online" ? data.players : data.players.filter((p: PlayerRole) => !p.isEliminated)
        );
        // Si el backend nos devuelve quién empieza, lo guardamos
        if (data.startingPlayerId) {
          setStartingPlayerId(data.startingPlayerId);
        }
      } catch (err) {
        toast({
          title: "Error",
          description: "No se pudieron cargar los roles",
          variant: "destructive",
        });
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchRoles();
  }, [roomCode, mode, navigate, toast]);

  // Helper para obtener nombre del que empieza
  const getStartingPlayerName = () => {
    if (!startingPlayerId) return "Un ciudadano";
    const p = players.find(player => player.id === startingPlayerId);
    return p ? p.name : "Desconocido";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Cargando roles…
      </div>
    );
  }

  // ---------------------------------------------------
  // 2️⃣ MODO ONLINE
  // ---------------------------------------------------
  if (mode === "online") {
    let me = players.find((p) => p.id === playerId) || players.find((p) => p.name === playerName);

    if (!me) {
      return <div className="min-h-screen flex items-center justify-center">Esperando datos...</div>;
    }

    if (me.isEliminated) {
      return (
        <div className="min-h-screen flex items-center justify-center p-4">
          <Card className="p-8 space-y-6 text-center max-w-md w-full">
            <h1 className="text-3xl font-bold">Estás eliminado</h1>
            <Button
              onClick={() => navigate("/gameplay", { state: { roomCode, playerId: me.id, mode: "online" } })}
              className="w-full h-14 text-lg"
            >
              Seguir la partida
            </Button>
          </Card>
        </div>
      );
    }

    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="p-8 space-y-6 text-center max-w-md w-full">
          <h1 className="text-3xl font-bold">Tu rol</h1>

          {!showRole ? (
            <Button
              onClick={() => setShowRole(true)}
              className="w-full h-14 text-lg"
            >
              <Eye className="mr-2" /> Ver mi rol
            </Button>
          ) : (
            <>
              <h2 className="text-4xl font-bold mb-4">
                {me.role === "impostor" ? (
                  <span className="text-destructive">IMPOSTOR</span>
                ) : (
                  <span className="text-primary">CIUDADANO</span>
                )}
              </h2>
              
              {me.role === "ciudadano" && (
                 <p className="text-xl font-medium mb-4">Palabra: <strong>{me.word}</strong></p>
              )}

              {/* 👉 AVISO DE QUIÉN EMPIEZA (ONLINE) */}
              <div className="bg-muted/30 p-3 rounded-lg border border-border/50">
                <p className="text-sm text-muted-foreground">Empieza la partida:</p>
                <p className="text-lg font-bold text-primary">{getStartingPlayerName()}</p>
              </div>

              <Button
                onClick={() =>
                  navigate("/gameplay", {
                    state: { roomCode, playerId: me?.id, mode: "online" },
                  })
                }
                className="w-full h-14 text-lg mt-4"
              >
                Continuar
              </Button>
            </>
          )}
        </Card>
      </div>
    );
  }

  // ---------------------------------------------------
  // 3️⃣ MODO LOCAL (Un solo dispositivo)
  // ---------------------------------------------------
  const current = players[currentIndex];

  // PANTALLA FINAL (Todos han visto su rol)
  if (finished) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="p-8 space-y-6 text-center max-w-md w-full">
          <h1 className="text-3xl font-bold">¡Roles asignados!</h1>

          {/* 👉 AVISO DE QUIÉN EMPIEZA (LOCAL) */}
          <div className="bg-muted/30 p-4 rounded-xl border-2 border-primary/20">
            <p className="text-muted-foreground mb-1">El primer jugador en hablar es:</p>
            <p className="text-2xl font-bold text-primary animate-pulse">
              {getStartingPlayerName()}
            </p>
          </div>

          <Button
            onClick={() =>
              navigate("/gameplay", {
                state: { roomCode, mode: "single-device" },
              })
            }
            className="w-full h-14 text-lg"
          >
            <ArrowRight className="mr-2" />
            Empezar partida
          </Button>
        </Card>
      </div>
    );
  }

  if (!current) return <div>No players found.</div>;

  // PANTALLA INDIVIDUAL (Pasar el móvil)
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="p-8 max-w-md w-full space-y-6">
        {!showRole ? (
          <>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Jugador {currentIndex + 1} de {players.length}
              </p>
              <h1 className="text-3xl font-bold mt-2">{current.name}</h1>
            </div>
            <Button onClick={() => setShowRole(true)} className="w-full h-14 text-lg">
              <Eye className="mr-2" /> Ver mi rol
            </Button>
          </>
        ) : (
          <>
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold">
                 {current.role === "impostor" ? (
                  <span className="text-destructive">IMPOSTOR</span>
                ) : (
                  <span className="text-primary">CIUDADANO</span>
                )}
              </h1>
               {current.role === "ciudadano" && (
                 <p className="text-xl">Palabra: <strong>{current.word}</strong></p>
               )}
            </div>

            <Button
              onClick={() => {
                setShowRole(false);
                if (currentIndex < players.length - 1) {
                  setCurrentIndex(currentIndex + 1);
                } else {
                  setFinished(true);
                }
              }}
              className="w-full h-14 text-lg"
              variant="secondary"
            >
              {currentIndex < players.length - 1 ? "Siguiente jugador" : "Finalizar"}
            </Button>
          </>
        )}
      </Card>
    </div>
  );
};

export default RoleAssignment;