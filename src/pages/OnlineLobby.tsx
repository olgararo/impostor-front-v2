import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Copy, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const OnlineLobby = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [roomCode] = useState("ABCD1234"); // TODO: Generate real room code

  const copyRoomCode = () => {
    navigator.clipboard.writeText(roomCode);
    toast({
      title: "¡Código copiado!",
      description: "Compártelo con tus amigos",
    });
  };

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-background via-background to-secondary/5">
      <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in-50 duration-700">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/mode-selection")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver
          </Button>
          <h1 className="text-3xl font-bold">Partida Online</h1>
          <div className="w-24"></div>
        </div>

        {/* Room Code Card */}
        <Card className="p-8 text-center space-y-4 border-2 border-secondary">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-muted-foreground">
              Código de Sala
            </h2>
            <div className="text-6xl font-bold tracking-wider text-secondary">
              {roomCode}
            </div>
          </div>
          <Button
            onClick={copyRoomCode}
            variant="outline"
            size="lg"
            className="border-2 border-secondary hover:bg-secondary/10"
          >
            <Copy className="mr-2 h-5 w-5" />
            Copiar Código
          </Button>
          <p className="text-sm text-muted-foreground">
            Comparte este código con tus amigos para que se unan
          </p>
        </Card>

        {/* Waiting for players */}
        <Card className="p-8 text-center space-y-6">
          <div className="flex flex-col items-center gap-4">
            <div className="p-6 rounded-full bg-primary/10">
              <Users className="h-16 w-16 text-primary animate-pulse" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Esperando jugadores...</h2>
              <p className="text-muted-foreground">
                Esta función estará disponible próximamente
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default OnlineLobby;
