import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { Play } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

// Servicio que genera una nueva palabra y nuevos roles
import { startGame } from "@/services/gameService";

export default function RoundSetup() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const location = useLocation();

  // Recibimos roomCode + mode (online o single-device)
  const { roomCode, mode } = location.state || {};

  // Si no hay sala → no se puede continuar
  if (!roomCode) {
    navigate("/");
    return null;
  }

  const [impostorCount, setImpostorCount] = useState("1");
  const [category, setCategory] = useState("todas");

  const handleStartNextRound = async () => {
  try {
    await startGame(roomCode, parseInt(impostorCount), category);

    navigate("/role-assignment", {
      state: {
        roomCode,
        mode,
        playerId: mode === "online" ? location.state.playerId : null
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
        <h1 className="text-3xl font-bold">Nueva Ronda</h1>

        <p className="text-muted-foreground">
          Ajusta cómo queréis jugar la siguiente ronda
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
                <SelectItem value="animales">Animales</SelectItem>
                <SelectItem value="comida">Comida</SelectItem>
                <SelectItem value="profesiones">Profesiones</SelectItem>
                <SelectItem value="objetos">Objetos</SelectItem>
                <SelectItem value="lugares">Lugares</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Botón de iniciar siguiente ronda */}
        <Button
          onClick={handleStartNextRound}
          className="w-full h-14 text-lg"
        >
          <Play className="mr-2" />
          Empezar siguiente ronda
        </Button>
      </Card>
    </div>
  );
}
