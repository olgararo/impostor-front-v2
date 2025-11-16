import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Smartphone, Globe, ArrowLeft } from "lucide-react";

const ModeSelection = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-primary/5">
      <div className="w-full max-w-2xl space-y-8 animate-in fade-in-50 duration-700">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver
        </Button>

        {/* Title */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold">Selecciona el Modo</h1>
          <p className="text-muted-foreground text-lg">
            ¿Cómo quieres jugar?
          </p>
        </div>

        {/* Mode Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Local Mode */}
          <Card 
            className="p-8 space-y-6 border-2 hover:border-primary cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
            onClick={() => navigate("/local-lobby")}
          >
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Smartphone className="h-12 w-12 text-primary" />
              </div>
              
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Partida Local</h2>
                <p className="text-muted-foreground">
                  Juega en un solo dispositivo. Perfecto para amigos en el mismo lugar.
                </p>
              </div>

              <div className="pt-4 space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent"></span>
                  <span>Sin internet requerido</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent"></span>
                  <span>Pasa el dispositivo</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Online Mode */}
          <Card 
            className="p-8 space-y-6 border-2 hover:border-secondary cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-secondary/20 group"
            onClick={() => navigate("/online-lobby")}
          >
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="p-4 rounded-full bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
                <Globe className="h-12 w-12 text-secondary" />
              </div>
              
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Partida Online</h2>
                <p className="text-muted-foreground">
                  Juega con amigos en diferentes dispositivos. Comparte el código de sala.
                </p>
              </div>

              <div className="pt-4 space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent"></span>
                  <span>Múltiples dispositivos</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent"></span>
                  <span>Modo híbrido disponible</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ModeSelection;
