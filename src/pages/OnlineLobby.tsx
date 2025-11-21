// import { useState, useEffect, useRef } from "react";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { useNavigate, useLocation } from "react-router-dom";
// import { ArrowLeft, Copy, Play } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";

// import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
// import { Label } from "@/components/ui/label";

// import { getRoomData, startOnlineGame } from "@/services/onlineLobbyService";
// import { createRoom, joinRoom } from "@/services/roomService";
// import { getCategories } from "@/services/wordService";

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

//   // ----------------------------
//   // ESTADO SEGURO
//   // ----------------------------
//   const [playerName, setPlayerName] = useState(
//     navState.playerName || localStorage.getItem("playerName") || ""
//   );

//   // Si el nombre NO está → mostrar formulario hasta introducirlo
//   const [askName, setAskName] = useState(!playerName);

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
//   const [categories, setCategories] = useState<any[]>([]);

//   const hasRun = useRef(false);

//   // -------------------------------------------------------
//   // 1️⃣ PANTALLA: INTRODUCIR NOMBRE (host)
//   // -------------------------------------------------------
//   if (askName) {
//     return (
//       <div className="min-h-screen p-4 flex items-center justify-center">
//         <Card className="p-6 w-full max-w-md space-y-4">
//           <h1 className="text-2xl font-bold text-center">Introduce tu nombre</h1>

//           <Input
//             placeholder="Tu nombre"
//             value={playerName}
//             onChange={(e) => setPlayerName(e.target.value)}
//             className="h-12 text-lg"
//           />

//           <Button
//             className="w-full h-12"
//             disabled={!playerName.trim()}
//             onClick={() => {
//               localStorage.setItem("playerName", playerName.trim());
//               setAskName(false); // ❗ NO navega → simplemente continúa
//             }}
//           >
//             Continuar
//           </Button>
//         </Card>
//       </div>
//     );
//   }

//   // -------------------------------------------------------
//   // 2️⃣ Crear sala si NO existe
//   // -------------------------------------------------------
//   useEffect(() => {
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

//         const join = await joinRoom(room.code, playerName);
//         setPlayerId(join.playerId);
//         localStorage.setItem("playerId", join.playerId);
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
//   }, [playerName]);

//   // -------------------------------------------------------
//   // 3️⃣ Cargar categorías
//   // -------------------------------------------------------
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

//   // -------------------------------------------------------
//   // 4️⃣ Polling sala
//   // -------------------------------------------------------
//   useEffect(() => {
//     if (!roomCode) return;

//     const load = async () => {
//       try {
//         const data = await getRoomData(roomCode);
//         setRoom(data);

//         if (!playerId) {
//           const me = data.players.find((p) => p.name === playerName);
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
//   }, [roomCode]);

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

//       {/* Código */}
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
//                 className={`p-4 ${p.id === room.hostId ? "border-primary border-2" : ""}`}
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
//                   {categories.map((c) => (
//                     <SelectItem key={c.name} value={c.name}>
//                       {c.name}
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
//                 roomCode,
//                 parseInt(impostorCount),
//                 category
//               );

//               navigate("/role-assignment", { state: result });
//             } catch {
//               toast({
//                 title: "Error",
//                 description: "No se pudo iniciar la partida",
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

// import { useState, useEffect, useRef } from "react";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { useNavigate, useLocation } from "react-router-dom";
// import { ArrowLeft, Copy, Play } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";

// import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
// import { Label } from "@/components/ui/label";

// import { getRoomData, startOnlineGame } from "@/services/onlineLobbyService";
// import { createRoom, joinRoom } from "@/services/roomService";
// import { getCategories } from "@/services/wordService";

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

//   // 1️⃣ ESTADO SEGURO QUE NO ROMPE
//   const [playerName, setPlayerName] = useState(
//     navState.playerName || localStorage.getItem("playerName") || ""
//   );
//   const [askName, setAskName] = useState(!playerName);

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
//   const [categories, setCategories] = useState<any[]>([]);

//   const hasRun = useRef(false);

//   // 2️⃣ FORMULARIO DE NOMBRE
//   const renderAskName = askName;

//   // 3️⃣ CREAR SALA
//   useEffect(() => {
//     if (renderAskName) return;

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

//         const join = await joinRoom(room.code, playerName);
//         setPlayerId(join.playerId);
//         localStorage.setItem("playerId", join.playerId);
//       } catch {
//         toast({ title: "Error", description: "No se pudo crear la sala", variant: "destructive" });
//         navigate("/");
//       } finally {
//         setLoading(false);
//       }
//     };

//     create();
//   }, [renderAskName]);

//   // 4️⃣ CATEGORÍAS
//   useEffect(() => {
//     if (renderAskName) return;

//     const load = async () => {
//       try {
//         const cats = await getCategories();
//         setCategories(cats);
//       } catch {
//         toast({ title: "Error", description: "No se pudieron cargar las categorías" });
//       }
//     };
//     load();
//   }, [renderAskName]);

//   // 5️⃣ POLLING
//   useEffect(() => {
//     if (!roomCode || renderAskName) return;

//     const load = async () => {
//       try {
//         const data = await getRoomData(roomCode);
//         setRoom(data);

//         if (!playerId) {
//           const me = data.players.find((p) => p.name === playerName);
//           if (me) {
//             setPlayerId(me.id);
//             localStorage.setItem("playerId", me.id);
//           }
//         }
//       } catch {
//         toast({ title: "Error", description: "La sala se perdió", variant: "destructive" });
//         navigate("/");
//       }
//     };

//     load();
//     const int = setInterval(load, 1500);
//     return () => clearInterval(int);
//   }, [roomCode, renderAskName]);

//   // 6️⃣ UI SI FALTA EL NOMBRE (AHORA SÍ SE PUEDE)
//   if (renderAskName) {
//     return (
//       <div className="min-h-screen p-4 flex items-center justify-center">
//         <Card className="p-6 w-full max-w-md space-y-4">
//           <h1 className="text-2xl font-bold text-center">Introduce tu nombre</h1>

//           <Input
//             placeholder="Tu nombre"
//             value={playerName}
//             onChange={(e) => setPlayerName(e.target.value)}
//             className="h-12 text-lg"
//           />

//           <Button
//             className="w-full h-12"
//             disabled={!playerName.trim()}
//             onClick={() => {
//               localStorage.setItem("playerName", playerName.trim());
//               setAskName(false);
//             }}
//           >
//             Continuar
//           </Button>
//         </Card>
//       </div>
//     );
//   }

//   // 7️⃣ LOADING
//   if (loading || !room) {
//     return <div className="min-h-screen flex items-center justify-center text-xl">Cargando...</div>;
//   }

//   const isHost = playerId === room.hostId;
//   const canStart = room.players.length >= 4;

//   // 8️⃣ LOBBY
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

//       {/* resto igual */}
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

import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

import { getRoomData } from "@/services/onlineLobbyService";
import { createRoom, joinRoom } from "@/services/roomService";
import { getCategories } from "@/services/wordService";
import { startOnlineGame } from "@/services/onlineLobbyService"; // Asegurarse de importar startOnlineGame

interface RoomData {
  code: string;
  players: { id: string; name: string }[];
  hostId: string;
}

export default function OnlineLobby() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const location = useLocation();

  // -------------------------------
  //    🔥 Recuperar datos seguros (SIEMPRE AL INICIO DEL COMPONENTE)
  // -------------------------------
  const navState = location.state || {};

  // ✅ CORRECCIÓN 1: Inicializamos el nombre como un string.
  const initialName = navState.playerName || localStorage.getItem("playerName") || "";
  const [localPlayerName, setLocalPlayerName] = useState<string>(initialName);
  
  // ✅ NUEVO ESTADO: Controla si el usuario ha confirmado el nombre pulsando "Continuar"
  const [isNameConfirmed, setIsNameConfirmed] = useState(initialName.trim().length > 0); 


  const [roomCode, setRoomCode] = useState<string | null>(
    navState.roomCode || localStorage.getItem("roomCode") || null
  );

  const [playerId, setPlayerId] = useState<string | null>(
    navState.playerId || localStorage.getItem("playerId") || null
  );

  // -------------------------------
  //    Variables UI
  // -------------------------------
  const [room, setRoom] = useState<RoomData | null>(null);
  const [loading, setLoading] = useState(true);

  const [impostorCount, setImpostorCount] = useState("1");
  const [category, setCategory] = useState("todas");
  const [categories, setCategories] = useState<any[]>([]);

  const hasRun = useRef(false);

  // -------------------------------------------------------
  // 1️⃣ Crear sala si NO existe (useEffect)
  // -------------------------------------------------------
  useEffect(() => {
    // Si el nombre aún no ha sido confirmado, salimos.
    if (!isNameConfirmed) return;
    
    if (hasRun.current) return;
    hasRun.current = true;

    // Si ya existe → no crear otra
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

        // Guardar playerId 
        localStorage.setItem("playerId", join.playerId);

      } catch (err) {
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
  }, [isNameConfirmed]); // Depende de la confirmación del nombre

  // -------------------------------------------------------
  // 2️⃣ Cargar categorías (useEffect)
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
  }, []);

  // -------------------------------------------------------
  // 3️⃣ Polling de sala (useEffect)
  // -------------------------------------------------------
  useEffect(() => {
    if (!roomCode || !isNameConfirmed) return;

    const load = async () => {
      try {
        const data = await getRoomData(roomCode);
        setRoom(data);

        // Si tu playerId aún no existe → lo guardamos desde backend
        if (!playerId) {
          const me = data.players.find(p => p.name === localPlayerName);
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
  }, [roomCode, isNameConfirmed]); 


  // -------------------------------------------------------
  // 4️⃣ PANTALLA DE CAPTURA DE NOMBRE (Return condicional)
  // -------------------------------------------------------
  // ✅ CORRECCIÓN CLAVE: Solo mostramos este formulario si el nombre no ha sido CONFIRMADO.
  if (!isNameConfirmed) {
    return (
      <div className="min-h-screen p-4 flex items-center justify-center">
        <Card className="p-6 w-full max-w-md space-y-4">
          <h1 className="text-2xl font-bold text-center">Introduce tu nombre</h1>

          <Input
            placeholder="Tu nombre"
            value={localPlayerName} 
            onChange={(e) => setLocalPlayerName(e.target.value)}
            onKeyDown={(e) => { // Permitimos pulsar Enter
                if (e.key === 'Enter' && localPlayerName.trim().length > 0) {
                    localStorage.setItem("playerName", localPlayerName.trim());
                    setIsNameConfirmed(true);
                }
            }}
            className="h-12 text-lg"
          />

          <Button
            className="w-full h-12"
            disabled={localPlayerName.trim().length === 0}
            onClick={() => {
              // Guardamos el nombre limpio en localStorage
              localStorage.setItem("playerName", localPlayerName.trim());
              // ⭐ CAMBIO CLAVE: Confirmamos que el nombre ha sido introducido. 
              // Esto hace que el componente se re-renderice y pase a la siguiente fase.
              setIsNameConfirmed(true); 
            }}
          >
            Continuar
          </Button>
        </Card>
      </div>
    );
  }

  // -------------------------------------------------------
  // 5️⃣ Loading
  // -------------------------------------------------------
  if (loading || !room) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Cargando...
      </div>
    );
  }

  // -------------------------------------------------------
  // 6️⃣ Host y reglas
  // -------------------------------------------------------
  const isHost = playerId === room.hostId;
  const canStart = room.players.length >= 4;

  // -------------------------------------------------------
  // 7️⃣ UI del lobby 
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

      {/* Código */}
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
                className={`p-4 ${p.id === room.hostId ? "border-primary border-2" : ""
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

            {/* Impostores */}
            <div>
              <Label>Número de impostores</Label>
              <Select value={impostorCount} onValueChange={setImpostorCount}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Categoría */}
            <div>
              <Label>Categoría</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas</SelectItem>
                  {categories.map((c: any) => (
                    <SelectItem key={c.name} value={c.name}>
                      {c.name}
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

              // Pasamos mode="online" y playerId al siguiente paso
              navigate("/role-assignment", { 
                state: { 
                  ...result, 
                  mode: "online", 
                  playerId 
                } 
              });

            } catch {
              toast({
                title: "Error",
                description: "No se pudo iniciar la partida",
                variant: "destructive"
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
      {/* 🔵 BOTÓN NUEVA PARTIDA */}
      <Button
        variant="destructive"
        className="w-full h-14 text-lg mt-4"
        onClick={() => {
          // 1. Borrar todo lo relacionado con la sesión actual
          localStorage.removeItem("playerId");
          localStorage.removeItem("playerName");
          localStorage.removeItem("roomCode");

          // 2. Volver al menú principal
          navigate("/");

          // 3. Recargar para limpiar la memoria del componente
          setTimeout(() => window.location.reload(), 100);
        }}
      >
        Nueva Partida
      </Button>


    </div>
  );
}