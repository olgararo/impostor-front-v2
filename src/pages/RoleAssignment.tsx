import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff, Users, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LocationState {
  players: string[];
  impostorCount: number;
  category: string;
}

interface PlayerRole {
  name: string;
  role: "impostor" | "ciudadano";
  word?: string;
}

const WORDS_BY_CATEGORY: Record<string, string[]> = {
  animales: ["Perro", "Gato", "León", "Elefante", "Jirafa", "Pingüino", "Delfín", "Águila"],
  comida: ["Pizza", "Hamburguesa", "Sushi", "Tacos", "Paella", "Pasta", "Ensalada", "Helado"],
  profesiones: ["Médico", "Profesor", "Ingeniero", "Chef", "Bombero", "Policía", "Artista", "Piloto"],
  objetos: ["Mesa", "Silla", "Teléfono", "Computadora", "Libro", "Reloj", "Cámara", "Lámpara"],
  lugares: ["Playa", "Montaña", "Ciudad", "Bosque", "Desierto", "Isla", "Museo", "Parque"],
};

const RoleAssignment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const state = location.state as LocationState;

  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [isRoleVisible, setIsRoleVisible] = useState(false);
  const [playerRoles, setPlayerRoles] = useState<PlayerRole[]>([]);
  const [allRolesRevealed, setAllRolesRevealed] = useState(false);

  useEffect(() => {
    if (!state || !state.players || state.players.length < 4) {
      toast({
        title: "Error",
        description: "No hay datos de la partida",
        variant: "destructive",
      });
      navigate("/local-lobby");
      return;
    }

    // Asignar roles
    const roles = assignRoles(state.players, state.impostorCount, state.category);
    setPlayerRoles(roles);
  }, [state, navigate, toast]);

  const assignRoles = (players: string[], impostorCount: number, category: string): PlayerRole[] => {
    // Seleccionar palabra aleatoria
    let allWords: string[] = [];
    if (category === "todas") {
      allWords = Object.values(WORDS_BY_CATEGORY).flat();
    } else {
      allWords = WORDS_BY_CATEGORY[category] || WORDS_BY_CATEGORY.animales;
    }
    const word = allWords[Math.floor(Math.random() * allWords.length)];

    // Crear array de índices y mezclar
    const indices = [...Array(players.length)].map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }

    // Asignar roles
    return players.map((name, index) => ({
      name,
      role: indices.slice(0, impostorCount).includes(index) ? "impostor" : "ciudadano",
      word: indices.slice(0, impostorCount).includes(index) ? undefined : word,
    }));
  };

  const currentPlayer = playerRoles[currentPlayerIndex];

  const handleShowRole = () => {
    setIsRoleVisible(true);
  };

  const handleHideAndNext = () => {
    setIsRoleVisible(false);
    if (currentPlayerIndex < playerRoles.length - 1) {
      setTimeout(() => {
        setCurrentPlayerIndex(currentPlayerIndex + 1);
      }, 300);
    } else {
      setAllRolesRevealed(true);
    }
  };

  const handleStartGame = () => {
    navigate("/gameplay", {
      state: {
        players: playerRoles,
        category: state.category,
      },
    });
  };

  if (!currentPlayer && !allRolesRevealed) {
    return null;
  }

  if (allRolesRevealed) {
    return (
      <div className="min-h-screen p-4 bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center">
        <Card className="p-8 max-w-md w-full space-y-6 text-center animate-in fade-in-50 duration-700">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
            <Users className="w-10 h-10 text-primary" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">¡Todos los roles asignados!</h1>
            <p className="text-muted-foreground">
              Es hora de comenzar el juego. ¡Buena suerte descubriendo al impostor!
            </p>
          </div>
          <Button onClick={handleStartGame} size="lg" className="w-full h-14 text-lg font-bold">
            <ArrowRight className="mr-2 h-5 w-5" />
            Comenzar Juego
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center">
      <Card className="p-8 max-w-md w-full space-y-6 animate-in fade-in-50 duration-700">
        {!isRoleVisible ? (
          <>
            <div className="text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
                <Users className="w-10 h-10 text-primary" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Jugador {currentPlayerIndex + 1} de {playerRoles.length}
                </p>
                <h1 className="text-3xl font-bold">Es el turno de</h1>
                <p className="text-4xl font-bold text-primary">{currentPlayer.name}</p>
              </div>
              <p className="text-muted-foreground">
                Asegúrate de que nadie más esté mirando la pantalla
              </p>
            </div>
            <Button onClick={handleShowRole} size="lg" className="w-full h-14 text-lg font-bold">
              <Eye className="mr-2 h-5 w-5" />
              Ver Mi Rol
            </Button>
          </>
        ) : (
          <>
            <div className="text-center space-y-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Tu rol es</p>
                <h1 className="text-4xl font-bold">
                  {currentPlayer.role === "impostor" ? (
                    <span className="text-destructive">IMPOSTOR</span>
                  ) : (
                    <span className="text-primary">CIUDADANO</span>
                  )}
                </h1>
              </div>

              <Card className="p-6 bg-muted/50">
                {currentPlayer.role === "impostor" ? (
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Tu misión</p>
                    <p className="font-medium">
                      Descubre la palabra secreta y haz creer que la conoces desde el principio.
                      No levantes sospechas.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">La palabra secreta es</p>
                    <p className="text-3xl font-bold text-primary">{currentPlayer.word}</p>
                  </div>
                )}
              </Card>

              <p className="text-sm text-muted-foreground">
                Memoriza esta información y no la compartas con nadie
              </p>
            </div>
            <Button
              onClick={handleHideAndNext}
              size="lg"
              variant="secondary"
              className="w-full h-14 text-lg font-bold"
            >
              <EyeOff className="mr-2 h-5 w-5" />
              {currentPlayerIndex < playerRoles.length - 1
                ? `Ocultar y Pasar a ${playerRoles[currentPlayerIndex + 1].name}`
                : "Ocultar y Finalizar"}
            </Button>
          </>
        )}
      </Card>
    </div>
  );
};

export default RoleAssignment;
