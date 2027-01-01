import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { Play, RotateCcw } from "lucide-react"; 
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react"; 

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

import { startGame, resetGameTotal } from "@/services/gameService"; 
import { getCategories } from "@/services/wordService"; 
import { socket } from "@/socket";

export default function RoundSetup() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const location = useLocation();

  // 1️⃣ HOOKS: Inicialización incondicional
  const { 
    roomCode: initialRoomCode, 
    mode: initialMode, 
    playerId: initialPlayerId 
  } = location.state || {};
  
  const [roomCode] = useState(initialRoomCode || null); 
  const [mode] = useState(initialMode || null);
  const [playerId] = useState(initialPlayerId || null);

  const [impostorCount, setImpostorCount] = useState("1");
  const [category, setCategory] = useState("todas");
  // useState se inicializa con un array vacío, lo que es correcto.
  const [categories, setCategories] = useState([]); 

  // Hook para cargar categorías (useEffect)
  useEffect(() => {
    const load = async () => {
      try {
        const cats = await getCategories(); 
        // El backend devuelve un array de strings: ["animales", "comida", ...]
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

  // Validación
  if (!roomCode) {
    navigate("/"); 
    return null;
  }
  
  const handleNewGame = async () => {
      try {
          await resetGameTotal(roomCode); 
          toast({ title: "Partida Reiniciada", description: "Vuelve a crear tu sala." });
      } catch (error) {
          toast({ 
              title: "Error de reinicio", 
              description: "No se pudo comunicar con el servidor, pero los datos locales se borrarán.",
              variant: "destructive"
          });
      }

      localStorage.removeItem("roomCode");
      localStorage.removeItem("playerId");
      localStorage.removeItem("playerName");

      navigate("/");
      setTimeout(() => window.location.reload(), 100); 
  };

  const handleStartNextRound = async () => {
    try {
      const result= await startGame(roomCode, parseInt(impostorCount), category);
      // 2. 🔥 EMITIR EVENTO SOCKET (Esto faltaba)
      // Esto avisa a todos (incluido al host si está escuchando) que la data cambió
      if (mode === "online") {
        socket.emit("start-game", roomCode, result);
      }
      navigate("/role-assignment", {
        state: {
          ...result, // Pasamos el resultado fresco
          roomCode,
          mode,
          playerId: mode === "online" ? playerId : null 
        }
      });

    } catch (err) {
      toast({
        title: "Error",
        description: "No se pudo iniciar la siguiente ronda",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="p-8 max-w-md w-full space-y-6 text-center">
        <h1 className="text-3xl font-bold">Nueva Partida</h1>

        <p className="text-muted-foreground">
          Ajusta cómo queréis jugar la siguiente partida
        </p>

        <div className="space-y-6 text-left">

          {/* Número de impostores */}
          <div className="space-y-2">
            <Label>Número de impostores</Label>
            <Select value={impostorCount} onValueChange={setImpostorCount}>
              <SelectTrigger>
                <SelectValue placeholder="Elige un número" />
              </SelectTrigger>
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
            <Label>Categoría de palabras</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Elige una categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas</SelectItem>
                
                {/* ✅ CORRECCIÓN CLAVE: Mapeamos el array de strings directamente */}
                {categories.map((name) => (
                    <SelectItem key={name} value={name}>
                      {name}
                    </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Botón principal: Empezar siguiente ronda */}
        <Button
          onClick={handleStartNextRound}
          className="w-full h-14 text-lg"
        >
          <Play className="mr-2" />
          Empezar partida
        </Button>
        
        {/* Botón Nueva Partida */}
        <Button
          onClick={handleNewGame}
          variant="destructive"
          className="w-full h-14 text-lg"
        >
          <RotateCcw className="mr-2 h-5 w-5" />
          Salir y crear otra sala
        </Button>

      </Card>
    </div>
  );
}