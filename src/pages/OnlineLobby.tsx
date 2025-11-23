// import { useState, useEffect, useRef } from "react";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { useNavigate, useLocation } from "react-router-dom";
// import { ArrowLeft, Copy, Play } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";

// import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
// import { Label } from "@/components/ui/label";

// import { getRoomData } from "@/services/onlineLobbyService";
// import { createRoom, joinRoom } from "@/services/roomService";
// import { getCategories } from "@/services/wordService";
// import { startOnlineGame } from "@/services/onlineLobbyService"; // Asegurarse de importar startOnlineGame
// // import { joinRoomSocket, onPlayerJoined, offPlayerJoined } from "@/socketActions";
// import { socket } from "../socket"

// interface RoomData {
//   code: string;
//   players: { id: string; name: string }[];
//   hostId: string;
// }

// export default function OnlineLobby() {
//   const navigate = useNavigate();
//   const { toast } = useToast();
//   const location = useLocation();

//   // -------------------------------
//   //    🔥 Recuperar datos seguros (SIEMPRE AL INICIO DEL COMPONENTE)
//   // -------------------------------
//   const navState = location.state || {};

//   // ✅ CORRECCIÓN 1: Inicializamos el nombre como un string.
//   const initialName = navState.playerName || localStorage.getItem("playerName") || "";
//   const [localPlayerName, setLocalPlayerName] = useState<string>(initialName);
  
//   // ✅ NUEVO ESTADO: Controla si el usuario ha confirmado el nombre pulsando "Continuar"
//   const [isNameConfirmed, setIsNameConfirmed] = useState(initialName.trim().length > 0); 


//   const [roomCode, setRoomCode] = useState<string | null>(
//     navState.roomCode || localStorage.getItem("roomCode") || null
//   );

//   const [playerId, setPlayerId] = useState<string | null>(
//     navState.playerId || localStorage.getItem("playerId") || null
//   );

//   // -------------------------------
//   //    Variables UI
//   // -------------------------------
//   const [room, setRoom] = useState<RoomData | null>(null);
//   const [loading, setLoading] = useState(true);

//   const [impostorCount, setImpostorCount] = useState("1");
//   const [category, setCategory] = useState("todas");
//   const [categories, setCategories] = useState<string[]>([]); // Tipado como array de strings

//   const hasRun = useRef(false);

//   // -------------------------------------------------------
//   // 1️⃣ Crear sala si NO existe (useEffect)
//   // -------------------------------------------------------
//   useEffect(() => {
//     // Si el nombre aún no ha sido confirmado, salimos.
//     if (!isNameConfirmed) return;
    
//     if (hasRun.current) return;
//     hasRun.current = true;

//     // Si ya existe → no crear otra
//     if (roomCode) {
//       setLoading(false);
//       return;
//     }

//     const create = async () => {
//       try {
//         setLoading(true);

//         // Crear sala
//         const room = await createRoom();
//         setRoomCode(room.code);
//         localStorage.setItem("roomCode", room.code);

//         // Unirse como host
//         const join = await joinRoom(room.code, localPlayerName);
//         setPlayerId(join.playerId);
//         // Guardar playerId 
//         localStorage.setItem("playerId", join.playerId);
//          //Enviar Socket.IO porque ya existes en la sala real
//         // joinRoomSocket(room.code, localPlayerName);

//       } catch (err) {
//         toast({
//           title: "Error",
//           description: "No se pudo crear la sala",
//           variant: "destructive",
//         });
//         navigate("/");
//       } finally {
//         setLoading(false);
//       }
//     };

//     create();
//   }, [isNameConfirmed]); // Depende de la confirmación del nombre

//   // -------------------------------------------------------
//   // 2️⃣ Cargar categorías (useEffect)
//   // -------------------------------------------------------
//   useEffect(() => {
//     const load = async () => {
//       try {
//         // Obtenemos array de strings: ["animales", "comida", ...]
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
//   }, []); // Se carga una vez

// // ⭐ 3️⃣ WebSockets para sincronizar jugadores en tiempo real
// // useEffect(() => {
// //   if (!roomCode || !isNameConfirmed) return;

// //   // 1. Enviar evento al servidor cuando el usuario entra
// //   // joinRoomSocket(roomCode, localPlayerName);

// //   // 2. Escuchar cuando otro jugador se une
// //   onPlayerJoined((player) => {
// //     console.log("🟢 Jugador conectado en tiempo real:", player);

// //     setRoom(prev => {
// //       if (!prev) return prev;

// //       // ❌ evitar que un jugador se añada dos veces
// //       const exists = prev.players.some(p => p.id === player.id);
// //       if (exists) return prev;

// //       return {
// //         ...prev,
// //         players: [...prev.players, player]
// //       };
// //     });
// //   });

// //   // limpiar sockets al salir
// //   return () => {
// //     offPlayerJoined();
// //   };
// // }, [roomCode, isNameConfirmed]);

//   // -------------------------------------------------------
//   // 3️⃣ Polling de sala (useEffect)
//   // -------------------------------------------------------
//   useEffect(() => {
//     if (!roomCode || !isNameConfirmed) return;

//     const load = async () => {
//       try {
//         const data = await getRoomData(roomCode);
//         setRoom(data);

//         // Si tu playerId aún no existe → lo guardamos desde backend
//         if (!playerId) {
//           const me = data.players.find(p => p.name === localPlayerName);
//           if (me) {
//             setPlayerId(me.id);
//             localStorage.setItem("playerId", me.id);
//           }
//         }

//       } catch {
//         toast({
//           title: "Error",
//           description: "La sala se perdió",
//           variant: "destructive",
//         });
//         navigate("/");
//       }
//     };

//     load();
//     const int = setInterval(load, 1500);
//     return () => clearInterval(int);
//   }, [roomCode, isNameConfirmed]); 

//   useEffect(() => {
//   socket.on("game-started", (data) => {
//     console.log("🎉 Partida iniciada!", data);

//     navigate("/role-assignment", {
//       state: {
//         ...data,
//         mode: "online",
//         playerId,
//       },
//     });
//   });

//   return () => {
//     socket.off("game-started");
//   };
// }, []);


//   // -------------------------------------------------------
//   // 4️⃣ PANTALLA DE CAPTURA DE NOMBRE (Return condicional)
//   // -------------------------------------------------------
//   if (!isNameConfirmed) {
//     return (
//       <div className="min-h-screen p-4 flex flex-col items-center justify-center">
//         <div className="w-full max-w-md space-y-6"> 

//           <Card className="p-8 w-full space-y-6"> 
//             <h1 className="text-3xl font-bold text-center">Introduce tu nombre</h1>

//             <Input
//               placeholder="Tu nombre"
//               value={localPlayerName}
//               onChange={(e) => setLocalPlayerName(e.target.value)}
//               onKeyDown={(e) => {
//                 if (e.key === 'Enter' && localPlayerName.trim().length > 0) {
//                     localStorage.setItem("playerName", localPlayerName.trim());
//                     setIsNameConfirmed(true);
//                 }
//               }}
//               className="h-14 text-lg text-center" 
//             />

//             <Button
//               className="w-full h-14 text-lg"
//               disabled={localPlayerName.trim().length === 0}
//               onClick={() => {
//                 localStorage.setItem("playerName", localPlayerName.trim());
//                 setIsNameConfirmed(true); 
//               }}
//             >
//               Continuar
//             </Button>
            
//           </Card>
          
//           <Button 
//             variant="link" 
//             onClick={() => navigate("/")} 
//             className="w-full text-muted-foreground hover:text-primary justify-center" 
//           >
//             <ArrowLeft className="mr-2 h-5 w-5" />
//             Volver a la selección de modo
//           </Button>

//         </div>
//       </div>
//     );
//   }

//   // -------------------------------------------------------
//   // 5️⃣ Loading
//   // -------------------------------------------------------
//   if (loading || !room) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-xl">
//         Cargando...
//       </div>
//     );
//   }

//   // -------------------------------------------------------
//   // 6️⃣ Host y reglas
//   // -------------------------------------------------------
//   const isHost = playerId === room.hostId;
//   const canStart = room.players.length >= 4;

//   // -------------------------------------------------------
//   // 7️⃣ UI del lobby 
//   // -------------------------------------------------------
//   return (
//     <div className="min-h-screen p-4 max-w-4xl mx-auto space-y-6">
//       <div className="flex justify-between items-center">
//         <Button variant="ghost" onClick={() => navigate("/")}>
//           <ArrowLeft className="mr-2" /> Volver
//         </Button>
//         <h1 className="text-3xl font-bold">Sala Online</h1>
//         <div className="w-24" />
//       </div>

//       <Card className="p-8 text-center">
//         <h2 className="text-lg text-muted-foreground">Código:</h2>
//         <p className="text-6xl font-bold">{room.code}</p>
//         <Button
//           onClick={() => {
//             navigator.clipboard.writeText(room.code);
//             toast({ title: "Código copiado" });
//           }}
//           className="mt-4"
//         >
//           <Copy className="mr-2" /> Copiar
//         </Button>
//       </Card>

//       <div className="grid md:grid-cols-3 gap-6">

//         {/* Jugadores */}
//         <Card className="md:col-span-2 p-6 space-y-4">
//           <h2 className="text-xl font-bold">Jugadores conectados</h2>

//           <div className="grid grid-cols-2 gap-3">
//             {room.players.map((p) => (
//               <Card
//                 key={p.id}
//                 className={`p-4 ${p.id === room.hostId ? "border-primary border-2" : ""
//                   }`}
//               >
//                 {p.name}
//                 {p.id === room.hostId && (
//                   <p className="text-xs text-primary">Host</p>
//                 )}
//               </Card>
//             ))}
//           </div>
//         </Card>

//         {/* Configuración del host */}
//         {isHost && (
//           <Card className="p-6 space-y-4">
//             <h2 className="text-xl font-bold">Configuración</h2>

//             {/* Impostores */}
//             <div>
//               <Label>Número de impostores</Label>
//               <Select value={impostorCount} onValueChange={setImpostorCount}>
//                 <SelectTrigger><SelectValue /></SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="1">1</SelectItem>
//                   <SelectItem value="2">2</SelectItem>
//                   <SelectItem value="3">3</SelectItem>
//                   <SelectItem value="4">4</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* Categoría */}
//             <div>
//               <Label>Categoría</Label>
//               <Select value={category} onValueChange={setCategory}>
//                 <SelectTrigger><SelectValue /></SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="todas">Todas</SelectItem>
//                   {/* ✅ CORRECCIÓN CLAVE: Mapeamos el array de strings directamente */}
//                   {categories.map((name: string) => (
//                     <SelectItem key={name} value={name}>
//                       {name}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>
//           </Card>
//         )}
//       </div>

//       {isHost ? (
//         <Button
//           disabled={!canStart}
//           className="w-full h-14 text-lg"
//           onClick={async () => {
//             try {
//               const result = await startOnlineGame(
//                 roomCode!,
//                 parseInt(impostorCount),
//                 category
//               );

//               socket.emit("start-game", roomCode, result);

//               // Pasamos mode="online" y playerId al siguiente paso
//               navigate("/role-assignment", { 
//                 state: { 
//                   ...result, 
//                   mode: "online", 
//                   playerId 
//                 } 
//               });

//             } catch {
//               toast({
//                 title: "Error",
//                 description: "No se pudo iniciar la partida",
//                 variant: "destructive"
//               });
//             }
//           }}
//         >
//           <Play className="mr-2" /> Iniciar Partida
//         </Button>
//       ) : (
//         <p className="text-center text-muted-foreground">
//           Esperando a que el host inicie…
//         </p>
//       )}
//       {/* 🔵 BOTÓN NUEVA PARTIDA */}
//       <Button
//         variant="destructive"
//         className="w-full h-14 text-lg mt-4"
//         onClick={() => {
//           // 1. Borrar todo lo relacionado con la sesión actual
//           localStorage.removeItem("playerId");
//           localStorage.removeItem("playerName");
//           localStorage.removeItem("roomCode");

//           // 2. Volver al menú principal
//           navigate("/");

//           // 3. Recargar para limpiar la memoria del componente
//           setTimeout(() => window.location.reload(), 100);
//         }}
//       >
//         Nueva Partida
//       </Button>


//     </div>
//   );
// }
// import { useState, useEffect, useRef } from "react";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { useNavigate, useLocation } from "react-router-dom";
// import { ArrowLeft, Copy, Play } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";

// import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
// import { Label } from "@/components/ui/label";

// import { getRoomData } from "@/services/onlineLobbyService";
// import { createRoom, joinRoom } from "@/services/roomService";
// import { getCategories } from "@/services/wordService";
// import { startOnlineGame } from "@/services/onlineLobbyService";
// import { socket } from "@/socket";
// import { joinRoomSocket} from "@/socketActions";


// interface RoomData {
//   code: string;
//   players: { id: string; name: string }[];
//   hostId: string;
// }

// export default function OnlineLobby() {
//   const navigate = useNavigate();
//   const { toast } = useToast();
//   const location = useLocation();

//   const navState = location.state || {};

//   const initialName = navState.playerName || localStorage.getItem("playerName") || "";
//   const [localPlayerName, setLocalPlayerName] = useState<string>(initialName);
//   const [isNameConfirmed, setIsNameConfirmed] = useState(initialName.trim().length > 0);

//   const [roomCode, setRoomCode] = useState<string | null>(
//     navState.roomCode || localStorage.getItem("roomCode") || null
//   );

//   const [playerId, setPlayerId] = useState<string | null>(
//     navState.playerId || localStorage.getItem("playerId") || null
//   );

//   const [room, setRoom] = useState<RoomData | null>(null);
//   const [loading, setLoading] = useState(true);

//   const [impostorCount, setImpostorCount] = useState("1");
//   const [category, setCategory] = useState("todas");
//   const [categories, setCategories] = useState<string[]>([]);

//   const hasRun = useRef(false);

//   // -------------------------------------------------------
//   // 1️⃣ Crear sala si no existe
//   // -------------------------------------------------------
//   useEffect(() => {
//     if (!isNameConfirmed) return;
//     if (hasRun.current) return;
//     hasRun.current = true;

//     if (roomCode) {
//       setLoading(false);
//       return;
//     }

//     const create = async () => {
//       try {
//         setLoading(true);

//         const room = await createRoom();
//         setRoomCode(room.code);
//         localStorage.setItem("roomCode", room.code);

//         const join = await joinRoom(room.code, localPlayerName);
//         setPlayerId(join.playerId);
//         localStorage.setItem("playerId", join.playerId);
//         joinRoomSocket(room.code, localPlayerName);

//       } catch {
//         toast({
//           title: "Error",
//           description: "No se pudo crear la sala",
//           variant: "destructive",
//         });
//         navigate("/");
//       } finally {
//         setLoading(false);
//       }
//     };

//     create();
//   }, [isNameConfirmed]);


//   // -------------------------------------------------------
//   // 2️⃣ Cargar categorías
//   // -------------------------------------------------------
//   useEffect(() => {
//     const load = async () => {
//       try {
//         const cats = await getCategories();
//         setCategories(cats);
//       } catch {
//         toast({ title: "Error", description: "No se pudieron cargar las categorías" });
//       }
//     };
//     load();
//   }, []);


//   // -------------------------------------------------------
//   // ⭐ 3️⃣ WebSocket → Unirse a la sala REAL
//   // -------------------------------------------------------
//   // useEffect(() => {
//   //   if (isNameConfirmed && roomCode) {
//   //     socket.emit("join-room", roomCode, localPlayerName);
//   //   }
//   // }, [isNameConfirmed, roomCode]);
// useEffect(() => {
//     if (isNameConfirmed && roomCode) {
//       joinRoomSocket(roomCode, localPlayerName);
//     }
//   }, [isNameConfirmed, roomCode, localPlayerName]);


//   // -------------------------------------------------------
//   // 4️⃣ Polling de sala
//   // -------------------------------------------------------
//   useEffect(() => {
//     if (!roomCode || !isNameConfirmed) return;

//     const load = async () => {
//       try {
//         const data = await getRoomData(roomCode);
//         setRoom(data);

//         if (!playerId) {
//           const me = data.players.find(p => p.name === localPlayerName);
//           if (me) {
//             setPlayerId(me.id);
//             localStorage.setItem("playerId", me.id);
//           }
//         }

//       } catch {
//         toast({
//           title: "Error",
//           description: "La sala se perdió",
//           variant: "destructive",
//         });
//         navigate("/");
//       }
//     };

//     load();
//     const int = setInterval(load, 1500);
//     return () => clearInterval(int);

//   }, [roomCode, isNameConfirmed]);


//   // -------------------------------------------------------
//   // 5️⃣ WebSocket → Cuando el host inicia partida
//   // -------------------------------------------------------
//   useEffect(() => {
//     const listener = (data: any) => {
//       navigate("/role-assignment", {
//         state: {
//           ...data,
//              roomCode, 
//           mode: "online",
//           playerId,
//         },
//       });
//     };

//     socket.on("game-started", listener);

//     return () => {
//       socket.off("game-started", listener);
//     };
//   }, [playerId, navigate]);


//   // -------------------------------------------------------
//   // UI
//   // -------------------------------------------------------

//   if (!isNameConfirmed) {
//     return (
//       <div className="min-h-screen p-4 flex flex-col items-center justify-center">
//         <div className="w-full max-w-md space-y-6">
//           <Card className="p-8 w-full space-y-6">
//             <h1 className="text-3xl font-bold text-center">Introduce tu nombre</h1>

//             <Input
//               placeholder="Tu nombre"
//               value={localPlayerName}
//               onChange={e => setLocalPlayerName(e.target.value)}
//               onKeyDown={e => {
//                 if (e.key === "Enter" && localPlayerName.trim().length > 0) {
//                   localStorage.setItem("playerName", localPlayerName.trim());
//                   setIsNameConfirmed(true);
//                 }
//               }}
//               className="h-14 text-lg text-center"
//             />

//             <Button
//               className="w-full h-14 text-lg"
//               disabled={localPlayerName.trim().length === 0}
//               onClick={() => {
//                 localStorage.setItem("playerName", localPlayerName.trim());
//                 setIsNameConfirmed(true);
//               }}
//             >
//               Continuar
//             </Button>
//           </Card>

//           <Button variant="link" onClick={() => navigate("/")} className="w-full justify-center">
//             <ArrowLeft className="mr-2" /> Volver
//           </Button>
//         </div>
//       </div>
//     );
//   }

//   if (loading || !room) return <div className="min-h-screen flex items-center justify-center text-xl">Cargando...</div>;

//   const isHost = playerId === room.hostId;
//   const canStart = room.players.length >= 4;

//   return (
//     <div className="min-h-screen p-4 max-w-4xl mx-auto space-y-6">

//       <div className="flex justify-between items-center">
//         <Button variant="ghost" onClick={() => navigate("/")}>
//           <ArrowLeft className="mr-2" /> Volver
//         </Button>
//         <h1 className="text-3xl font-bold">Sala Online</h1>
//         <div className="w-24" />
//       </div>

//       <Card className="p-8 text-center">
//         <h2 className="text-lg text-muted-foreground">Código:</h2>
//         <p className="text-6xl font-bold">{room.code}</p>
//         <Button
//           className="mt-4"
//           onClick={() => {
//             navigator.clipboard.writeText(room.code);
//             toast({ title: "Código copiado" });
//           }}
//         >
//           <Copy className="mr-2" /> Copiar
//         </Button>
//       </Card>

//       <div className="grid md:grid-cols-3 gap-6">
//         <Card className="md:col-span-2 p-6 space-y-4">
//           <h2 className="text-xl font-bold">Jugadores conectados</h2>
//           <div className="grid grid-cols-2 gap-3">
//             {room.players.map((p) => (
//               <Card key={p.id} className={`p-4 ${p.id === room.hostId ? "border-primary border-2" : ""}`}>
//                 {p.name}
//                 {p.id === room.hostId && <p className="text-xs text-primary">Host</p>}
//               </Card>
//             ))}
//           </div>
//         </Card>

//         {isHost && (
//           <Card className="p-6 space-y-4">
//             <h2 className="text-xl font-bold">Configuración</h2>

//             <div>
//               <Label>Número de impostores</Label>
//               <Select value={impostorCount} onValueChange={setImpostorCount}>
//                 <SelectTrigger><SelectValue /></SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="1">1</SelectItem>
//                   <SelectItem value="2">2</SelectItem>
//                   <SelectItem value="3">3</SelectItem>
//                   <SelectItem value="4">4</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>

//             <div>
//               <Label>Categoría</Label>
//               <Select value={category} onValueChange={setCategory}>
//                 <SelectTrigger><SelectValue /></SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="todas">Todas</SelectItem>
//                   {categories.map((name) => (
//                     <SelectItem key={name} value={name}>{name}</SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>
//           </Card>
//         )}
//       </div>

//       {isHost ? (
//         <Button
//           disabled={!canStart}
//           className="w-full h-14 text-lg"
//           onClick={async () => {
//             try {
//               const result = await startOnlineGame(roomCode!, parseInt(impostorCount), category);
//               socket.emit("start-game", roomCode, result);

//               navigate("/role-assignment", {
//                 state: { ...result, mode: "online", playerId },
//               });
//             } catch {
//               toast({
//                 title: "Error",
//                 description: "No se pudo iniciar la partida",
//                 variant: "destructive",
//               });
//             }
//           }}
//         >
//           <Play className="mr-2" /> Iniciar Partida
//         </Button>
//       ) : (
//         <p className="text-center text-muted-foreground">Esperando a que el host inicie…</p>
//       )}

//       <Button
//         variant="destructive"
//         className="w-full h-14 text-lg mt-4"
//         onClick={() => {
//           localStorage.removeItem("playerId");
//           localStorage.removeItem("playerName");
//           localStorage.removeItem("roomCode");
//           navigate("/");
//           setTimeout(() => window.location.reload(), 100);
//         }}
//       >
//         Nueva Partida
//       </Button>
//     </div>
//   );
// }
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Copy, Play } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

import { getRoomData } from "@/services/onlineLobbyService";
import { createRoom, joinRoom } from "@/services/roomService";
import { getCategories } from "@/services/wordService";
import { startOnlineGame } from "@/services/onlineLobbyService";
import { socket } from "@/socket";

interface RoomData {
  code: string;
  players: { id: string; name: string }[];
  hostId: string;
}

export default function OnlineLobby() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const location = useLocation();

  const navState = location.state || {};

  // Nombre local
  const initialName =
    navState.playerName || localStorage.getItem("playerName") || "";
  const [localPlayerName, setLocalPlayerName] =
    useState<string>(initialName);
  const [isNameConfirmed, setIsNameConfirmed] = useState(
    initialName.trim().length > 0
  );

  // Sala / jugador
  const [roomCode, setRoomCode] = useState<string | null>(
    navState.roomCode || localStorage.getItem("roomCode") || null
  );

  const [playerId, setPlayerId] = useState<string | null>(
    navState.playerId || localStorage.getItem("playerId") || null
  );

  // Estado UI
  const [room, setRoom] = useState<RoomData | null>(null);
  const [loading, setLoading] = useState(true);

  const [impostorCount, setImpostorCount] = useState("1");
  const [category, setCategory] = useState("todas");
  const [categories, setCategories] = useState<string[]>([]);

  const hasRun = useRef(false);

  // -------------------------------------------------------
  // 1️⃣ Crear sala si no existe (sólo una vez)
  // -------------------------------------------------------
  useEffect(() => {
    if (!isNameConfirmed) return;
    if (hasRun.current) return;
    hasRun.current = true;

    // Si ya tengo sala, no creo otra
    if (roomCode) {
      setLoading(false);
      return;
    }

    const create = async () => {
      try {
        setLoading(true);

        // Crear sala
        const room = await createRoom();
        setRoomCode(room.code);
        localStorage.setItem("roomCode", room.code);

        // Unirse como host
        const join = await joinRoom(room.code, localPlayerName);
        setPlayerId(join.playerId);
        localStorage.setItem("playerId", join.playerId);
      } catch {
        toast({
          title: "Error",
          description: "No se pudo crear la sala",
          variant: "destructive",
        });
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    create();
  }, [isNameConfirmed, roomCode, localPlayerName, navigate, toast]);

  // -------------------------------------------------------
  // 2️⃣ Cargar categorías
  // -------------------------------------------------------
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
  }, [toast]);

  // -------------------------------------------------------
  // 3️⃣ WebSocket → Unirse a la sala real
  // -------------------------------------------------------
  useEffect(() => {
    if (isNameConfirmed && roomCode) {
      socket.emit("join-room", roomCode, localPlayerName);
    }
  }, [isNameConfirmed, roomCode, localPlayerName]);

  // -------------------------------------------------------
  // 4️⃣ Polling de sala para tener lista de jugadores, hostId, etc.
  // -------------------------------------------------------
  useEffect(() => {
    if (!roomCode || !isNameConfirmed) return;

    const load = async () => {
      try {
        const data = await getRoomData(roomCode);
        setRoom(data);

        // Si aún no tengo playerId, lo busco por nombre
        if (!playerId) {
          const me = data.players.find(
            (p) => p.name === localPlayerName
          );
          if (me) {
            setPlayerId(me.id);
            localStorage.setItem("playerId", me.id);
          }
        }
      } catch {
        toast({
          title: "Error",
          description: "La sala se perdió",
          variant: "destructive",
        });
        navigate("/");
      }
    };

    load();
    const int = setInterval(load, 1500);
    return () => clearInterval(int);
  }, [roomCode, isNameConfirmed, playerId, localPlayerName, navigate, toast]);

  // -------------------------------------------------------
  // 5️⃣ WebSocket → cuando el host inicia partida
  //     TODOS los jugadores vienen aquí
  // -------------------------------------------------------
  useEffect(() => {
    const listener = (data: any) => {
      // data = resultado de startGameService
      navigate("/role-assignment", {
        state: {
          ...data,
          roomCode,
          mode: "online",
          playerId,
          playerName: localPlayerName,
        },
      });
    };

    socket.on("game-started", listener);
    return () => {
      socket.off("game-started", listener);
    };
  }, [navigate, roomCode, playerId, localPlayerName]);

  // -------------------------------------------------------
  // 6️⃣ UI: pedir nombre si no está confirmado
  // -------------------------------------------------------
  if (!isNameConfirmed) {
    return (
      <div className="min-h-screen p-4 flex flex-col items-center justify-center">
        <div className="w-full max-w-md space-y-6">
          <Card className="p-8 w-full space-y-6">
            <h1 className="text-3xl font-bold text-center">
              Introduce tu nombre
            </h1>

            <Input
              placeholder="Tu nombre"
              value={localPlayerName}
              onChange={(e) => setLocalPlayerName(e.target.value)}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  localPlayerName.trim().length > 0
                ) {
                  localStorage.setItem(
                    "playerName",
                    localPlayerName.trim()
                  );
                  setIsNameConfirmed(true);
                }
              }}
              className="h-14 text-lg text-center"
            />

            <Button
              className="w-full h-14 text-lg"
              disabled={localPlayerName.trim().length === 0}
              onClick={() => {
                localStorage.setItem(
                  "playerName",
                  localPlayerName.trim()
                );
                setIsNameConfirmed(true);
              }}
            >
              Continuar
            </Button>
          </Card>

          <Button
            variant="link"
            onClick={() => navigate("/")}
            className="w-full justify-center"
          >
            <ArrowLeft className="mr-2" />
            Volver
          </Button>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------
  // 7️⃣ Loading / error
  // -------------------------------------------------------
  if (loading || !room) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Cargando…
      </div>
    );
  }

  const isHost = playerId === room.hostId;
  const canStart = room.players.length >= 4;

  // -------------------------------------------------------
  // 8️⃣ UI del lobby
  // -------------------------------------------------------
  return (
    <div className="min-h-screen p-4 max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <Button variant="ghost" onClick={() => navigate("/")}>
          <ArrowLeft className="mr-2" /> Volver
        </Button>
        <h1 className="text-3xl font-bold">Sala Online</h1>
        <div className="w-24" />
      </div>

      <Card className="p-8 text-center">
        <h2 className="text-lg text-muted-foreground">Código:</h2>
        <p className="text-6xl font-bold">{room.code}</p>
        <Button
          onClick={() => {
            navigator.clipboard.writeText(room.code);
            toast({ title: "Código copiado" });
          }}
          className="mt-4"
        >
          <Copy className="mr-2" /> Copiar
        </Button>
      </Card>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Jugadores */}
        <Card className="md:col-span-2 p-6 space-y-4">
          <h2 className="text-xl font-bold">Jugadores conectados</h2>

          <div className="grid grid-cols-2 gap-3">
            {room.players.map((p) => (
              <Card
                key={p.id}
                className={`p-4 ${
                  p.id === room.hostId ? "border-primary border-2" : ""
                }`}
              >
                {p.name}
                {p.id === room.hostId && (
                  <p className="text-xs text-primary">Host</p>
                )}
              </Card>
            ))}
          </div>
        </Card>

        {/* Configuración del host */}
        {isHost && (
          <Card className="p-6 space-y-4">
            <h2 className="text-xl font-bold">Configuración</h2>

            <div>
              <Label>Número de impostores</Label>
              <Select
                value={impostorCount}
                onValueChange={setImpostorCount}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Categoría</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas</SelectItem>
                  {categories.map((name) => (
                    <SelectItem key={name} value={name}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </Card>
        )}
      </div>

      {isHost ? (
        <Button
          disabled={!canStart}
          className="w-full h-14 text-lg"
          onClick={async () => {
            try {
              const result = await startOnlineGame(
                roomCode!,
                parseInt(impostorCount),
                category
              );

              // Avisar a todos por WebSocket
              socket.emit("start-game", roomCode, result);

              // Navegar también en el host
              navigate("/role-assignment", {
                state: {
                  ...result,
                  roomCode,
                  mode: "online",
                  playerId,
                  playerName: localPlayerName,
                },
              });
            } catch {
              toast({
                title: "Error",
                description: "No se pudo iniciar la partida",
                variant: "destructive",
              });
            }
          }}
        >
          <Play className="mr-2" /> Iniciar Partida
        </Button>
      ) : (
        <p className="text-center text-muted-foreground">
          Esperando a que el host inicie…
        </p>
      )}

      {/* Botón nueva partida */}
      <Button
        variant="destructive"
        className="w-full h-14 text-lg mt-4"
        onClick={() => {
          localStorage.removeItem("playerId");
          localStorage.removeItem("playerName");
          localStorage.removeItem("roomCode");
          navigate("/");
          setTimeout(() => window.location.reload(), 100);
        }}
      >
        Nueva Partida
      </Button>
    </div>
  );
}
