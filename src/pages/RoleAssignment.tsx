// // import { useEffect, useState } from "react";
// // import { Button } from "@/components/ui/button";
// // import { Card } from "@/components/ui/card";
// // import { useNavigate, useLocation } from "react-router-dom";
// // import { Eye, EyeOff, ArrowRight } from "lucide-react";
// // import { useToast } from "@/hooks/use-toast";

// // // 👉 Servicio único para obtener roles
// // import { getOnlineRoles } from "@/services/roleService";

// // interface PlayerRole {
// //   id: string;
// //   name: string;
// //   role: "impostor" | "ciudadano";
// //   word?: string;
// // }

// // const RoleAssignment = () => {
// //   const navigate = useNavigate();
// //   const { toast } = useToast();
// //   const location = useLocation();

// //   const { roomCode } = location.state || {};

// //   const [players, setPlayers] = useState<PlayerRole[]>([]);
// //   const [currentIndex, setCurrentIndex] = useState(0);
// //   const [showRole, setShowRole] = useState(false);
// //   const [finished, setFinished] = useState(false);

// //   // ---------------------------------------------------
// //   // 1. Cargar roles SIEMPRE desde backend
// //   // ---------------------------------------------------
// //   useEffect(() => {
// //     if (!roomCode) {
// //       navigate("/");
// //       return;
// //     }

// //     const fetchRoles = async () => {
// //       try {
// //         const data = await getOnlineRoles(roomCode);
// //         setPlayers(data.players);
// //       } catch (err) {
// //         toast({
// //           title: "Error",
// //           description: "No se pudieron cargar los roles",
// //           variant: "destructive"
// //         });
// //         navigate("/");
// //       }
// //     };

// //     fetchRoles();
// //   }, [roomCode]);

// //   const current = players[currentIndex];

// //   const reveal = () => setShowRole(true);

// //   const next = () => {
// //     setShowRole(false);

// //     if (currentIndex < players.length - 1) {
// //       setCurrentIndex(currentIndex + 1);
// //     } else {
// //       setFinished(true);
// //     }
// //   };

// //   // ---------------------------------------------------
// //   // Cuando todos han visto su rol
// //   // ---------------------------------------------------
// //   if (finished) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center p-4">
// //         <Card className="p-8 space-y-6 text-center">
// //           <h1 className="text-3xl font-bold">¡Roles asignados!</h1>
// //           <p className="text-muted-foreground">
// //             Ya podéis comenzar la partida
// //           </p>

// //           <Button
// //             onClick={() =>
// //               navigate("/gameplay", {
// //                 state: { roomCode }
// //               })
// //             }
// //             className="w-full h-14 text-lg"
// //           >
// //             <ArrowRight className="mr-2" />
// //             Comenzar partida
// //           </Button>
// //         </Card>
// //       </div>
// //     );
// //   }

// //   if (!current) return null;

// //   // ---------------------------------------------------
// //   // Pantalla normal: revelar rol
// //   // ---------------------------------------------------
// //   return (
// //     <div className="min-h-screen flex items-center justify-center p-4">
// //       <Card className="p-8 max-w-md w-full space-y-6">

// //         {!showRole ? (
// //           <>
// //             <div className="text-center">
// //               <p className="text-sm text-muted-foreground">
// //                 Jugador {currentIndex + 1} de {players.length}
// //               </p>
// //               <h1 className="text-3xl font-bold mt-2">{current.name}</h1>
// //             </div>

// //             <Button onClick={reveal} className="w-full h-14 text-lg">
// //               <Eye className="mr-2" />
// //               Ver mi rol
// //             </Button>
// //           </>
// //         ) : (
// //           <>
// //             <div className="text-center space-y-4">
// //               <h1 className="text-4xl font-bold">
// //                 {current.role === "impostor" ? (
// //                   <span className="text-destructive">IMPOSTOR</span>
// //                 ) : (
// //                   <span className="text-primary">CIUDADANO</span>
// //                 )}
// //               </h1>

// //               {current.role === "ciudadano" && (
// //                 <Card className="p-4 bg-muted/50">
// //                   <p className="text-lg font-bold text-primary">
// //                     Palabra: {current.word}
// //                   </p>
// //                 </Card>
// //               )}
// //             </div>

// //             <Button
// //               onClick={next}
// //               className="w-full h-14 text-lg"
// //               variant="secondary"
// //             >
// //               <EyeOff className="mr-2" />
// //               {currentIndex < players.length - 1
// //                 ? `Siguiente jugador`
// //                 : "Finalizar"}
// //             </Button>
// //           </>
// //         )}
// //       </Card>
// //     </div>
// //   );
// // };

// // export default RoleAssignment;
// // import { useEffect, useState } from "react";
// // import { Button } from "@/components/ui/button";
// // import { Card } from "@/components/ui/card";
// // import { useNavigate, useLocation } from "react-router-dom";
// // import { Eye, EyeOff, ArrowRight } from "lucide-react";
// // import { useToast } from "@/hooks/use-toast";

// // // Backend
// // import { getOnlineRoles } from "@/services/roleService";
// // import { socket } from "@/socket";   // <-- IMPORTANTE


// // interface PlayerRole {
// //   id: string;
// //   name: string;
// //   role: "impostor" | "ciudadano";
// //   word?: string;
// // }

// // const RoleAssignment = () => {
// //   const navigate = useNavigate();
// //   const { toast } = useToast();
// //   const location = useLocation();

// //   const { roomCode, playerId, mode } = location.state || {};

// //   const [players, setPlayers] = useState<PlayerRole[]>([]);
// //   const [currentIndex, setCurrentIndex] = useState(0);
// //   const [showRole, setShowRole] = useState(false);
// //   const [finished, setFinished] = useState(false);

// //   useEffect(() => {
// //   if (mode !== "online") return;

// //   const handler = (data: any) => {
// //     console.log("🎉 Partida iniciada por el host!", data);

// //     navigate("/role-assignment", {
// //       state: {
// //         ...data,
// //         mode: "online",
// //         playerId,
// //       },
// //     });
// //   };

// //   socket.on("game-started", handler);

// //   // 🔥 cleanup correcto (TypeScript no da error)
// //   return () => {
// //     socket.off("game-started", handler);
// //   };
// // }, [mode, navigate, playerId]);
// //   // ---------------------------------------------
// //   // Cargar roles desde backend
// //   // ---------------------------------------------
// //   useEffect(() => {
// //     if (!roomCode) {
// //       navigate("/");
// //       return;
// //     }

// //     const fetchRoles = async () => {
// //       try {
// //         const data = await getOnlineRoles(roomCode);
// //         setPlayers(data.players);
// //       } catch {
// //         toast({
// //           title: "Error",
// //           description: "No se pudieron cargar los roles",
// //           variant: "destructive",
// //         });
// //         navigate("/");
// //       }
// //     };

// //     fetchRoles();
// //   }, [roomCode]);

// //   // ---------------------------------------------
// //   // MODO ONLINE: cada jugador ve SOLO SU ROL
// //   // ---------------------------------------------
// //   if (mode === "online") {
// //     const me = players.find((p) => p.id === playerId);

// //     if (!me) return null;

// //     return (
// //       <div className="min-h-screen flex items-center justify-center p-4">
// //         <Card className="p-8 space-y-6 text-center">
// //           <h1 className="text-3xl font-bold">Tu rol</h1>

// //           {!showRole ? (
// //             <Button onClick={() => setShowRole(true)} className="w-full h-14 text-lg">
// //               <Eye className="mr-2" />
// //               Ver mi rol
// //             </Button>
// //           ) : (
// //             <>
// //               <h2 className="text-4xl font-bold">
// //                 {me.role === "impostor"
// //                   ? "IMPOSTOR"
// //                   : `CIUDADANO – palabra: ${me.word}`}
// //               </h2>

// //               <Button
// //                 onClick={() =>
// //                   navigate("/gameplay", {
// //                     state: { roomCode, playerId, mode: "online" },
// //                   })
// //                 }
// //                 className="w-full h-14 text-lg"
// //               >
// //                 Continuar
// //               </Button>
// //             </>
// //           )}
// //         </Card>
// //       </div>
// //     );
// //   }

// //   // ---------------------------------------------
// //   // MODO “UN SOLO MÓVIL” → roles uno a uno
// //   // ---------------------------------------------
// //   const current = players[currentIndex];

// //   if (finished) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center p-4">
// //         <Card className="p-8 space-y-6 text-center">
// //           <h1 className="text-3xl font-bold">¡Roles asignados!</h1>

// //           <Button
// //             onClick={() =>
// //               navigate("/gameplay", { state: { roomCode, mode: "single-device" } })
// //             }
// //             className="w-full h-14 text-lg"
// //           >
// //             <ArrowRight className="mr-2" />
// //             Empezar partida
// //           </Button>
// //         </Card>
// //       </div>
// //     );
// //   }

// //   if (!current) return null;

// //   return (
// //     <div className="min-h-screen flex items-center justify-center p-4">
// //       <Card className="p-8 max-w-md w-full space-y-6">

// //         {!showRole ? (
// //           <>
// //             <div className="text-center">
// //               <p className="text-sm text-muted-foreground">
// //                 Jugador {currentIndex + 1} de {players.length}
// //               </p>
// //               <h1 className="text-3xl font-bold">{current.name}</h1>
// //             </div>

// //             <Button onClick={() => setShowRole(true)} className="w-full h-14 text-lg">
// //               <Eye className="mr-2" />
// //               Ver mi rol
// //             </Button>
// //           </>
// //         ) : (
// //           <>
// //             <h1 className="text-4xl font-bold text-center">
// //               {current.role === "impostor"
// //                 ? "IMPOSTOR"
// //                 : `CIUDADANO – palabra: ${current.word}`}
// //             </h1>

// //             <Button
// //               onClick={() => {
// //                 setShowRole(false);
// //                 if (currentIndex < players.length - 1) {
// //                   setCurrentIndex(currentIndex + 1);
// //                 } else {
// //                   setFinished(true);
// //                 }
// //               }}
// //               className="w-full h-14 text-lg"
// //               variant="secondary"
// //             >
// //               {currentIndex < players.length - 1 ? "Siguiente jugador" : "Finalizar"}
// //             </Button>
// //           </>
// //         )}
// //       </Card>
// //     </div>
// //   );
// // };

// // export default RoleAssignment;
// import { useEffect, useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { useNavigate, useLocation } from "react-router-dom";
// import { Eye, EyeOff, ArrowRight } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";

// import { getOnlineRoles } from "@/services/roleService";

// interface PlayerRole {
//   id: string;
//   name: string;
//   role: "impostor" | "ciudadano";
//   word?: string;
// }

// const RoleAssignment = () => {
//   const navigate = useNavigate();
//   const { toast } = useToast();
//   const location = useLocation();

//   // ➜ vienen del navigate() desde el lobby
//   const { roomCode, playerId, mode, playerName } = location.state || {};

//   const [players, setPlayers] = useState<PlayerRole[]>([]);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [showRole, setShowRole] = useState(false);
//   const [finished, setFinished] = useState(false);
//   const [loading, setLoading] = useState(true);

//   // ---------------------------------------------------
//   // 1️⃣ Cargar roles SIEMPRE desde backend
//   // ---------------------------------------------------
//   useEffect(() => {
//     if (!roomCode) {
//       navigate("/");
//       return;
//     }

//     const fetchRoles = async () => {
//       try {
//         const data = await getOnlineRoles(roomCode);
//         setPlayers(data.players);
//       } catch (err) {
//         toast({
//           title: "Error",
//           description: "No se pudieron cargar los roles",
//           variant: "destructive",
//         });
//         navigate("/");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchRoles();
//   }, [roomCode, navigate, toast]);

//   // Mientras cargan los roles
//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-xl">
//         Cargando roles…
//       </div>
//     );
//   }

//   // ---------------------------------------------------
//   // 2️⃣ MODO ONLINE: cada jugador ve sólo su rol
//   // ---------------------------------------------------
//   if (mode === "online") {
//     // Intentar encontrar primero por id; si no hay id, por nombre
//     let me =
//       players.find((p) => p.id === playerId) ||
//       players.find((p) => p.name === playerName);

//     // Si aún no lo encontramos, mostramos mensaje en vez de null
//     if (!me) {
//       return (
//         <div className="min-h-screen flex items-center justify-center text-xl">
//           Esperando datos de tu rol…
//         </div>
//       );
//     }

//     return (
//       <div className="min-h-screen flex items-center justify-center p-4">
//         <Card className="p-8 space-y-6 text-center">
//           <h1 className="text-3xl font-bold">Tu rol</h1>

//           {!showRole ? (
//             <Button
//               onClick={() => setShowRole(true)}
//               className="w-full h-14 text-lg"
//             >
//               <Eye className="mr-2" />
//               Ver mi rol
//             </Button>
//           ) : (
//             <>
//               <h2 className="text-4xl font-bold">
//                 {me.role === "impostor"
//                   ? "IMPOSTOR"
//                   : `CIUDADANO – palabra: ${me.word}`}
//               </h2>

//               <Button
//                 onClick={() =>
//                   navigate("/gameplay", {
//                     state: { roomCode, playerId: me.id, mode: "online" },
//                   })
//                 }
//                 className="w-full h-14 text-lg"
//               >
//                 Continuar
//               </Button>
//             </>
//           )}
//         </Card>
//       </div>
//     );
//   }

//   // ---------------------------------------------------
//   // 3️⃣ MODO “UN SOLO MÓVIL” (lo que ya tenías)
//   // ---------------------------------------------------
//   const current = players[currentIndex];

//   if (finished) {
//     return (
//       <div className="min-h-screen flex items-center justify-center p-4">
//         <Card className="p-8 space-y-6 text-center">
//           <h1 className="text-3xl font-bold">¡Roles asignados!</h1>

//           <Button
//             onClick={() =>
//               navigate("/gameplay", {
//                 state: { roomCode, mode: "single-device" },
//               })
//             }
//             className="w-full h-14 text-lg"
//           >
//             <ArrowRight className="mr-2" />
//             Empezar partida
//           </Button>
//         </Card>
//       </div>
//     );
//   }

//   if (!current) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-xl">
//         No hay jugadores en la sala.
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center p-4">
//       <Card className="p-8 max-w-md w-full space-y-6">
//         {!showRole ? (
//           <>
//             <div className="text-center">
//               <p className="text-sm text-muted-foreground">
//                 Jugador {currentIndex + 1} de {players.length}
//               </p>
//               <h1 className="text-3xl font-bold">{current.name}</h1>
//             </div>

//             <Button
//               onClick={() => setShowRole(true)}
//               className="w-full h-14 text-lg"
//             >
//               <Eye className="mr-2" />
//               Ver mi rol
//             </Button>
//           </>
//         ) : (
//           <>
//             <h1 className="text-4xl font-bold text-center">
//               {current.role === "impostor"
//                 ? "IMPOSTOR"
//                 : `CIUDADANO – palabra: ${current.word}`}
//             </h1>

//             <Button
//               onClick={() => {
//                 setShowRole(false);
//                 if (currentIndex < players.length - 1) {
//                   setCurrentIndex(currentIndex + 1);
//                 } else {
//                   setFinished(true);
//                 }
//               }}
//               className="w-full h-14 text-lg"
//               variant="secondary"
//             >
//               {currentIndex < players.length - 1
//                 ? "Siguiente jugador"
//                 : "Finalizar"}
//             </Button>
//           </>
//         )}
//       </Card>
//     </div>
//   );
// };

// export default RoleAssignment;

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import { getOnlineRoles } from "@/services/roleService";

interface PlayerRole {
  id: string;
  name: string;
  role: "impostor" | "ciudadano";
  word?: string;
}

const RoleAssignment = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const location = useLocation();

  const { roomCode, playerId, mode, playerName } = location.state || {};

  const [players, setPlayers] = useState<PlayerRole[]>([]);
  const [startingPlayerId, setStartingPlayerId] = useState<string | null>(null); // 👈 Estado para el ID
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showRole, setShowRole] = useState(false);
  const [finished, setFinished] = useState(false);
  const [loading, setLoading] = useState(true);

  // ---------------------------------------------------
  // 1️⃣ Cargar datos (incluido quién empieza)
  // ---------------------------------------------------
  useEffect(() => {
    if (!roomCode) {
      navigate("/");
      return;
    }

    const fetchRoles = async () => {
      try {
        const data = await getOnlineRoles(roomCode);
        setPlayers(data.players);
        // Si el backend nos devuelve quién empieza, lo guardamos
        if (data.startingPlayerId) {
          setStartingPlayerId(data.startingPlayerId);
        }
      } catch (err) {
        toast({
          title: "Error",
          description: "No se pudieron cargar los roles",
          variant: "destructive",
        });
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchRoles();
  }, [roomCode, navigate, toast]);

  // Helper para obtener nombre del que empieza
  const getStartingPlayerName = () => {
    if (!startingPlayerId) return "Un ciudadano";
    const p = players.find(player => player.id === startingPlayerId);
    return p ? p.name : "Desconocido";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Cargando roles…
      </div>
    );
  }

  // ---------------------------------------------------
  // 2️⃣ MODO ONLINE
  // ---------------------------------------------------
  if (mode === "online") {
    let me = players.find((p) => p.id === playerId) || players.find((p) => p.name === playerName);

    if (!me) {
      return <div className="min-h-screen flex items-center justify-center">Esperando datos...</div>;
    }

    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="p-8 space-y-6 text-center max-w-md w-full">
          <h1 className="text-3xl font-bold">Tu rol</h1>

          {!showRole ? (
            <Button
              onClick={() => setShowRole(true)}
              className="w-full h-14 text-lg"
            >
              <Eye className="mr-2" /> Ver mi rol
            </Button>
          ) : (
            <>
              <h2 className="text-4xl font-bold mb-4">
                {me.role === "impostor" ? (
                  <span className="text-destructive">IMPOSTOR</span>
                ) : (
                  <span className="text-primary">CIUDADANO</span>
                )}
              </h2>
              
              {me.role === "ciudadano" && (
                 <p className="text-xl font-medium mb-4">Palabra: <strong>{me.word}</strong></p>
              )}

              {/* 👉 AVISO DE QUIÉN EMPIEZA (ONLINE) */}
              <div className="bg-muted/30 p-3 rounded-lg border border-border/50">
                <p className="text-sm text-muted-foreground">Empieza la partida:</p>
                <p className="text-lg font-bold text-primary">{getStartingPlayerName()}</p>
              </div>

              <Button
                onClick={() =>
                  navigate("/gameplay", {
                    state: { roomCode, playerId: me?.id, mode: "online" },
                  })
                }
                className="w-full h-14 text-lg mt-4"
              >
                Continuar
              </Button>
            </>
          )}
        </Card>
      </div>
    );
  }

  // ---------------------------------------------------
  // 3️⃣ MODO LOCAL (Un solo dispositivo)
  // ---------------------------------------------------
  const current = players[currentIndex];

  // PANTALLA FINAL (Todos han visto su rol)
  if (finished) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="p-8 space-y-6 text-center max-w-md w-full">
          <h1 className="text-3xl font-bold">¡Roles asignados!</h1>

          {/* 👉 AVISO DE QUIÉN EMPIEZA (LOCAL) */}
          <div className="bg-muted/30 p-4 rounded-xl border-2 border-primary/20">
            <p className="text-muted-foreground mb-1">El primer jugador en hablar es:</p>
            <p className="text-2xl font-bold text-primary animate-pulse">
              {getStartingPlayerName()}
            </p>
          </div>

          <Button
            onClick={() =>
              navigate("/gameplay", {
                state: { roomCode, mode: "single-device" },
              })
            }
            className="w-full h-14 text-lg"
          >
            <ArrowRight className="mr-2" />
            Empezar partida
          </Button>
        </Card>
      </div>
    );
  }

  if (!current) return <div>No players found.</div>;

  // PANTALLA INDIVIDUAL (Pasar el móvil)
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="p-8 max-w-md w-full space-y-6">
        {!showRole ? (
          <>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Jugador {currentIndex + 1} de {players.length}
              </p>
              <h1 className="text-3xl font-bold mt-2">{current.name}</h1>
            </div>
            <Button onClick={() => setShowRole(true)} className="w-full h-14 text-lg">
              <Eye className="mr-2" /> Ver mi rol
            </Button>
          </>
        ) : (
          <>
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold">
                 {current.role === "impostor" ? (
                  <span className="text-destructive">IMPOSTOR</span>
                ) : (
                  <span className="text-primary">CIUDADANO</span>
                )}
              </h1>
               {current.role === "ciudadano" && (
                 <p className="text-xl">Palabra: <strong>{current.word}</strong></p>
               )}
            </div>

            <Button
              onClick={() => {
                setShowRole(false);
                if (currentIndex < players.length - 1) {
                  setCurrentIndex(currentIndex + 1);
                } else {
                  setFinished(true);
                }
              }}
              className="w-full h-14 text-lg"
              variant="secondary"
            >
              {currentIndex < players.length - 1 ? "Siguiente jugador" : "Finalizar"}
            </Button>
          </>
        )}
      </Card>
    </div>
  );
};

export default RoleAssignment;