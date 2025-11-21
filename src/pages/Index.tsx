// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { useNavigate } from "react-router-dom";
// import { Users, UserPlus } from "lucide-react";

// const Index = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-primary/5">
//       <div className="w-full max-w-md space-y-8 animate-in fade-in-50 duration-700">
//         {/* Logo/Title */}
//         <div className="text-center space-y-2">
//           <h1 className="text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
//             El Impostor
//           </h1>
//           <p className="text-muted-foreground text-lg">
//             ¿Quién está mintiendo?
//           </p>
//         </div>

//         {/* Main Actions */}
//         <Card className="p-8 space-y-4 border-2 backdrop-blur-sm bg-card/50">
//           <Button
//             size="lg"
//             className="w-full h-16 text-lg font-semibold shadow-lg hover:shadow-primary/50 transition-all duration-300"
//             onClick={() => navigate("/mode-selection")}
//           >
//             <Users className="mr-2 h-6 w-6" />
//             Crear Partida
//           </Button>

//           <Button
//             size="lg"
//             variant="outline"
//             className="w-full h-16 text-lg font-semibold border-2 hover:bg-primary/10 transition-all duration-300"
//             onClick={() => navigate("/join")}
//           >
//             <UserPlus className="mr-2 h-6 w-6" />
//             Unirse a Partida
//           </Button>
//         </Card>

//         {/* Footer */}
//         <p className="text-center text-sm text-muted-foreground">
//           Juego de deducción social para 4-20 jugadores
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Index;
import { useEffect} from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate} from "react-router-dom";
import { Users, UserPlus } from "lucide-react";
import logo from "/logo4.png";

const Index = () => {
  const navigate = useNavigate();
 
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
            onClick={() => navigate("/join")}
          >
            <UserPlus className="mr-2 h-6 w-6" />
            Unirse a Partida
          </Button>
        </Card>

        {/* FOOTER */}
        <p className="text-center text-sm text-muted-foreground">
          Juego de deducción social para 4-20 jugadores
        </p>

      </div>
    </div>
  );
};

export default Index;
