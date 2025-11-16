import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, UserPlus, Trash2, Play } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const LocalLobby = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [players, setPlayers] = useState<string[]>([]);
  const [newPlayerName, setNewPlayerName] = useState("");
  const [impostorCount, setImpostorCount] = useState("1");
  const [category, setCategory] = useState("todas");

  const addPlayer = () => {
    const trimmedName = newPlayerName.trim();
    if (!trimmedName) {
      toast({
        title: "Error",
        description: "El nombre no puede estar vacío",
        variant: "destructive",
      });
      return;
    }
    
    if (players.includes(trimmedName)) {
      toast({
        title: "Error",
        description: "Ya existe un jugador con ese nombre",
        variant: "destructive",
      });
      return;
    }

    if (players.length >= 12) {
      toast({
        title: "Error",
        description: "Máximo 12 jugadores",
        variant: "destructive",
      });
      return;
    }

    setPlayers([...players, trimmedName]);
    setNewPlayerName("");
    toast({
      title: "¡Jugador añadido!",
      description: `${trimmedName} se ha unido a la partida`,
    });
  };

  const removePlayer = (index: number) => {
    const removedPlayer = players[index];
    setPlayers(players.filter((_, i) => i !== index));
    toast({
      title: "Jugador eliminado",
      description: `${removedPlayer} ha sido eliminado`,
    });
  };

  const startGame = () => {
    if (players.length < 4) {
      toast({
        title: "Error",
        description: "Se necesitan al menos 4 jugadores",
        variant: "destructive",
      });
      return;
    }

    const maxImpostors = Math.floor(players.length / 2) - 1;
    if (parseInt(impostorCount) > maxImpostors) {
      toast({
        title: "Error",
        description: `Máximo ${maxImpostors} impostores para ${players.length} jugadores`,
        variant: "destructive",
      });
      return;
    }

    navigate("/role-assignment", {
      state: {
        players,
        impostorCount: parseInt(impostorCount),
        category,
      },
    });
  };

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-background via-background to-primary/5">
      <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in-50 duration-700">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/mode-selection")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver
          </Button>
          <h1 className="text-3xl font-bold">Partida Local</h1>
          <div className="w-24"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Player Management */}
          <Card className="md:col-span-2 p-6 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Jugadores ({players.length}/12)</h2>
              <p className="text-sm text-muted-foreground">
                Añade jugadores para la partida local
              </p>
            </div>

            {/* Add Player Form */}
            <div className="flex gap-2">
              <div className="flex-1">
                <Input
                  placeholder="Nombre del jugador"
                  value={newPlayerName}
                  onChange={(e) => setNewPlayerName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addPlayer()}
                  className="h-12"
                />
              </div>
              <Button onClick={addPlayer} size="lg" className="px-8">
                <UserPlus className="mr-2 h-5 w-5" />
                Añadir
              </Button>
            </div>

            {/* Players List */}
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {players.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No hay jugadores aún. ¡Añade al menos 4!
                </div>
              ) : (
                players.map((player, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border hover:border-primary transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                        {index + 1}
                      </div>
                      <span className="font-medium">{player}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removePlayer(index)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Game Configuration */}
          <Card className="p-6 space-y-6">
            <div className="space-y-2">
              <h2 className="text-xl font-bold">Configuración</h2>
              <p className="text-sm text-muted-foreground">
                Ajusta las opciones de la partida
              </p>
            </div>

            {/* Impostor Count */}
            <div className="space-y-2">
              <Label htmlFor="impostorCount">Número de Impostores</Label>
              <Select value={impostorCount} onValueChange={setImpostorCount}>
                <SelectTrigger id="impostorCount">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Impostor</SelectItem>
                  <SelectItem value="2">2 Impostores</SelectItem>
                  <SelectItem value="3">3 Impostores</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Category Selection */}
            <div className="space-y-2">
              <Label htmlFor="category">Categoría de Palabras</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="category">
                  <SelectValue />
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

            {/* Start Game Button */}
            <Button
              onClick={startGame}
              size="lg"
              className="w-full h-14 text-lg font-bold mt-8"
              disabled={players.length < 4}
            >
              <Play className="mr-2 h-5 w-5" />
              Empezar Partida
            </Button>

            {players.length < 4 && (
              <p className="text-sm text-center text-muted-foreground">
                Mínimo 4 jugadores para comenzar
              </p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LocalLobby;
