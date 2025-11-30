
import { useEffect} from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate} from "react-router-dom";
import { Users, UserPlus, Github, Linkedin } from "lucide-react";
import logo from "/logo4.png";

const Index = () => {
  const navigate = useNavigate();
  // Deshabilitamos temporalmente el modo online aquí también
  // const isOnlineDisabled = true; 
 
  useEffect(() => {
    localStorage.removeItem("roomCode");
    localStorage.removeItem("playerId");
    localStorage.removeItem("playerName");
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-primary/5">
      <div className="w-full max-w-md space-y-8 animate-in fade-in-50 duration-700">

        {/* LOGO */}
       {/* LOGO */}
{/* LOGO GRANDE */}
{/* LOGO XXL */}
<div className="text-center mt-2">
  <img
    src={logo}
    alt="El Impostor - Juegos en Equipo"
    className="w-[32rem] md:w-[40rem] mx-auto h-auto -mb-6"
  />
</div>

{/* TEXTO ULTRA PEGADO */}
<p className="text-center text-muted-foreground text-lg -mt-2">
  ¿Quién está mintiendo?
</p>



        {/* CARD DE BOTONES */}
        <Card className="p-8 space-y-4 border-2 backdrop-blur-sm bg-card/50">
          <Button
            size="lg"
            className="w-full h-16 text-lg font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all duration-300"
            onClick={() => navigate("/mode-selection")}
          >
            <Users className="mr-2 h-6 w-6" />
            Crear Partida
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="w-full h-16 text-lg font-semibold border-2 hover:bg-primary/10 transition-all duration-300"
            // disabled={isOnlineDisabled} // QUITAR CUANDO ONLINE DEJE DE ESTAR EN CONSTRUCCION
            onClick={() => navigate("/join")}
          >
            <UserPlus className="mr-2 h-6 w-6" />
            Unirse a Partida
          </Button>

            {/* MENSAJE DE ESTADO SI ESTÁ DESHABILITADO
              {isOnlineDisabled && (
                  <p className="text-center text-sm text-destructive font-medium">
                      El modo Online está temporalmente en proceso de construcción.
                  </p>
              )} */}
        </Card>

        {/* FOOTER */}
        <p className="text-center text-sm text-muted-foreground">
          Juego de deducción social para 3-20 jugadores
        </p>
        <p className=" text-center text-sm text-muted-foreground">
            Realizado por <span className="font-semibold text-primary">Gema Yébenes</span>
          </p>
          <div className="flex justify-center gap-4">
            {/* LINKEDIN */}
            <a
              href="https://www.linkedin.com/in/gema-y%C3%A9benes-caballero-83b6a6100" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-primary/50 text-primary hover:bg-primary/20 hover:scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(77,212,232,0.15)]"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6" />
            </a>

            {/* GITHUB */}
            <a
              href="https://github.com/gemayc" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-primary/50 text-primary hover:bg-primary/20 hover:scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(77,212,232,0.15)]"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6" />
            </a>
          </div>

      </div>
    </div>
  );
};

export default Index;
