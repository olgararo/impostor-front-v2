import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, LogIn } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const JoinGame = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [roomCode, setRoomCode] = useState("");
  const [playerName, setPlayerName] = useState("");

  const handleJoin = () => {
    if (!roomCode.trim() || !playerName.trim()) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos",
        variant: "destructive",
      });
      return;
    }

    // TODO: Implement actual join logic
    toast({
      title: "Próximamente",
      description: "La función online estará disponible pronto",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-secondary/5">
      <div className="w-full max-w-md space-y-8 animate-in fade-in-50 duration-700">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => navigate("/")}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver
        </Button>

        {/* Title */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold">Unirse a Partida</h1>
          <p className="text-muted-foreground text-lg">
            Introduce el código de sala
          </p>
        </div>

        {/* Form Card */}
        <Card className="p-8 space-y-6 border-2">
          <div className="space-y-4">
            {/* Player Name */}
            <div className="space-y-2">
              <Label htmlFor="playerName">Tu Nombre</Label>
              <Input
                id="playerName"
                placeholder="Introduce tu nombre"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="h-12 text-lg"
              />
            </div>

            {/* Room Code */}
            <div className="space-y-2">
              <Label htmlFor="roomCode">Código de Sala</Label>
              <Input
                id="roomCode"
                placeholder="Ej: ABCD1234"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                className="h-12 text-lg text-center font-bold tracking-wider"
                maxLength={8}
              />
            </div>
          </div>

          {/* Join Button */}
          <Button
            onClick={handleJoin}
            size="lg"
            className="w-full h-14 text-lg font-semibold"
          >
            <LogIn className="mr-2 h-5 w-5" />
            Unirse a la Partida
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default JoinGame;
