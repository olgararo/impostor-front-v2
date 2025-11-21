// // import { Card } from "@/components/ui/card";
// // import { Button } from "@/components/ui/button";
// // import { useNavigate, useLocation } from "react-router-dom";
// // import { Play } from "lucide-react";
// // import { useToast } from "@/hooks/use-toast";
// // import { useState } from "react";

// // import { Label } from "@/components/ui/label";
// // import {
// //   Select,
// //   SelectTrigger,
// //   SelectValue,
// //   SelectContent,
// //   SelectItem,
// // } from "@/components/ui/select";

// // // Servicio que genera una nueva palabra y nuevos roles
// // import { startGame } from "@/services/gameService";

// // export default function RoundSetup() {
// //   const navigate = useNavigate();
// //   const { toast } = useToast();
// //   const location = useLocation();

// //   // Recibimos roomCode + mode (online o single-device)
// //   const { roomCode, mode } = location.state || {};

// //   // Si no hay sala → no se puede continuar
// //   if (!roomCode) {
// //     navigate("/");
// //     return null;
// //   }

// //   const [impostorCount, setImpostorCount] = useState("1");
// //   const [category, setCategory] = useState("todas");

// //   const handleStartNextRound = async () => {
// //   try {
// //     await startGame(roomCode, parseInt(impostorCount), category);

// //     navigate("/role-assignment", {
// //       state: {
// //         roomCode,
// //         mode,
// //         playerId: mode === "online" ? location.state.playerId : null
// //       }
// //     });

// //   } catch (err) {
// //     toast({
// //       title: "Error",
// //       description: "No se pudo iniciar la siguiente ronda",
// //       variant: "destructive"
// //     });
// //   }
// // };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center p-4">
// //       <Card className="p-8 max-w-md w-full space-y-6 text-center">
// //         <h1 className="text-3xl font-bold">Nueva Ronda</h1>

// //         <p className="text-muted-foreground">
// //           Ajusta cómo queréis jugar la siguiente ronda
// //         </p>

// //         <div className="space-y-6 text-left">

// //           {/* Número de impostores */}
// //           <div className="space-y-2">
// //             <Label>Número de impostores</Label>
// //             <Select value={impostorCount} onValueChange={setImpostorCount}>
// //               <SelectTrigger>
// //                 <SelectValue placeholder="Elige un número" />
// //               </SelectTrigger>
// //               <SelectContent>
// //                 <SelectItem value="1">1</SelectItem>
// //                 <SelectItem value="2">2</SelectItem>
// //                 <SelectItem value="3">3</SelectItem>
// //                 <SelectItem value="4">4</SelectItem>
// //               </SelectContent>
// //             </Select>
// //           </div>

// //           {/* Categoría */}
// //           <div className="space-y-2">
// //             <Label>Categoría de palabras</Label>
// //             <Select value={category} onValueChange={setCategory}>
// //               <SelectTrigger>
// //                 <SelectValue placeholder="Elige una categoría" />
// //               </SelectTrigger>
// //               <SelectContent>
// //                 <SelectItem value="todas">Todas</SelectItem>
// //                 <SelectItem value="animales">Animales</SelectItem>
// //                 <SelectItem value="comida">Comida</SelectItem>
// //                 <SelectItem value="profesiones">Profesiones</SelectItem>
// //                 <SelectItem value="objetos">Objetos</SelectItem>
// //                 <SelectItem value="lugares">Lugares</SelectItem>
// //               </SelectContent>
// //             </Select>
// //           </div>
// //         </div>

// //         {/* Botón de iniciar siguiente ronda */}
// //         <Button
// //           onClick={handleStartNextRound}
// //           className="w-full h-14 text-lg"
// //         >
// //           <Play className="mr-2" />
// //           Empezar siguiente ronda
// //         </Button>
// //       </Card>
// //     </div>
// //   );
// // }

// import { Card } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { useNavigate, useLocation } from "react-router-dom";
// import { Play } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import { useState, useEffect } from "react"; // ⬅️ Se añade useEffect

// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectTrigger,
//   SelectValue,
//   SelectContent,
//   SelectItem,
// } from "@/components/ui/select";

// // Servicio que genera una nueva palabra y nuevos roles
// import { startGame } from "@/services/gameService";
// import { getCategories } from "@/services/wordService"; // ⬅️ Se añade la importación

// export default function RoundSetup() {
//   const navigate = useNavigate();
//   const { toast } = useToast();
//   const location = useLocation();

//   // Recibimos roomCode + mode (online o single-device)
//   const { roomCode, mode } = location.state || {};

//   // Si no hay sala → no se puede continuar
//   if (!roomCode) {
//     navigate("/");
//     return null;
//   }

//   const [impostorCount, setImpostorCount] = useState("1");
//   const [category, setCategory] = useState("todas");
//   const [categories, setCategories] = useState([]); // ⬅️ Estado para categorías

//   // Hook para cargar categorías
//   useEffect(() => {
//     const load = async () => {
//       try {
//         const cats = await getCategories();
//         setCategories(cats);
//       } catch {
//         toast({
//           title: "Error",
//           description: "No se pudieron cargar las categorías",
//         });
//       }
//     };
//     load();
//   }, []);
  
//   const handleStartNextRound = async () => {
//   try {
//     // Envía la configuración de categoría y número de impostores al backend
//     await startGame(roomCode, parseInt(impostorCount), category);

//     navigate("/role-assignment", {
//       state: {
//         roomCode,
//         mode,
//         playerId: mode === "online" ? location.state.playerId : null
//       }
//     });

//   } catch (err) {
//     toast({
//       title: "Error",
//       description: "No se pudo iniciar la siguiente ronda",
//       variant: "destructive"
//     });
//   }
// };

//   return (
//     <div className="min-h-screen flex items-center justify-center p-4">
//       <Card className="p-8 max-w-md w-full space-y-6 text-center">
//         <h1 className="text-3xl font-bold">Nueva Ronda</h1>

//         <p className="text-muted-foreground">
//           Ajusta cómo queréis jugar la siguiente ronda
//         </p>

//         <div className="space-y-6 text-left">

//           {/* Número de impostores */}
//           <div className="space-y-2">
//             <Label>Número de impostores</Label>
//             <Select value={impostorCount} onValueChange={setImpostorCount}>
//               <SelectTrigger>
//                 <SelectValue placeholder="Elige un número" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="1">1</SelectItem>
//                 <SelectItem value="2">2</SelectItem>
//                 <SelectItem value="3">3</SelectItem>
//                 <SelectItem value="4">4</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           {/* Categoría */}
//           <div className="space-y-2">
//             <Label>Categoría de palabras</Label>
//             <Select value={category} onValueChange={setCategory}>
//               <SelectTrigger>
//                 <SelectValue placeholder="Elige una categoría" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="todas">Todas</SelectItem>
//                 {/* ⬅️ Renderiza las categorías cargadas */}
//                 {categories.map((c) => (
//                     <SelectItem key={c.name} value={c.name}>
//                       {c.name}
//                     </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>
//         </div>

//         {/* Botón de iniciar siguiente ronda */}
//         <Button
//           onClick={handleStartNextRound}
//           className="w-full h-14 text-lg"
//         >
//           <Play className="mr-2" />
//           Empezar siguiente ronda
//         </Button>
//       </Card>
//     </div>
//   );
// }

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { Play } from "lucide-react";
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

// Servicio que genera una nueva palabra y nuevos roles
import { startGame } from "@/services/gameService";
import { getCategories } from "@/services/wordService"; 

export default function RoundSetup() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const location = useLocation();

  // 1️⃣ HOOKS: Desestructuramos el estado y usamos useState incondicionalmente
  const { 
    roomCode: initialRoomCode, 
    mode: initialMode, 
    playerId: initialPlayerId // Recibimos el ID del host
  } = location.state || {};
  
  // Usamos useState para inicializar valores clave (ejecución garantizada)
  const [roomCode] = useState(initialRoomCode || null); 
  const [mode] = useState(initialMode || null);
  const [playerId] = useState(initialPlayerId || null);

  const [impostorCount, setImpostorCount] = useState("1");
  const [category, setCategory] = useState("todas");
  const [categories, setCategories] = useState([]); 

  // Hook para cargar categorías (useEffect)
  useEffect(() => {
    const load = async () => {
      try {
        const cats = await getCategories(); 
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

  // 2️⃣ VALIDACIÓN: Si el código de sala esencial no existe, navegamos.
  if (!roomCode) {
    // Es vital que este return sea después de todos los Hooks
    navigate("/"); 
    return null;
  }
  
  const handleStartNextRound = async () => {
    try {
      // Usamos el roomCode que ya sabemos que existe.
      await startGame(roomCode, parseInt(impostorCount), category);

      // Pasamos playerId al siguiente componente SÓLO si estamos online
      navigate("/role-assignment", {
        state: {
          roomCode,
          mode,
          playerId: mode === "online" ? playerId : null // Ahora playerId viene de GamePlay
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
                {categories.map((c) => (
                    <SelectItem key={c.name} value={c.name}>
                      {c.name}
                    </SelectItem>
                ))}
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