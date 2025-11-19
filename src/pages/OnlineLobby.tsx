
// import { useState, useEffect, useRef } from "react";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { useNavigate, useLocation } from "react-router-dom";
// import { ArrowLeft, Copy, Users, Play } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// // ✅ CORREGIDO: Usar alias @/
// import { getRoomData, startOnlineGame } from "@/services/onlineLobbyService"; 
// import { createRoom, joinRoom } from "@/services/roomService"; 

// interface RoomData {
//   code: string;
//   players: { id: string; name: string }[];
//   hostId: string;
// }

// const OnlineLobby = () => {
//   const navigate = useNavigate();
//   const { toast } = useToast();
//   const location = useLocation();

//   // El estado puede tener roomCode/playerId si viene de JoinGame, o solo playerName si viene de CreateRoom
//   const { 
//     roomCode: initialRoomCode, 
//     playerId: initialPlayerId, 
//     playerName 
//   } = location.state || {};
  
//   // Ref para asegurar que la lógica de creación solo se ejecute una vez al montar
//   const isInitialRun = useRef(true); 

//   const [room, setRoom] = useState<RoomData | null>(null);
  
//   const [roomCode, setRoomCode] = useState(initialRoomCode);
//   const [playerId, setPlayerId] = useState(initialPlayerId);
//   const [loading, setLoading] = useState(true);

//   // ------------------------------------------------
//   // 1️⃣ LÓGICA CLAVE: CREAR LA SALA SI NO EXISTE (Solo Host) O FINALIZAR CARGA (Guest)
//   // ------------------------------------------------
//   useEffect(() => {
//     // Aseguramos que solo corra en el montaje inicial
//     if (!isInitialRun.current) return;
//     isInitialRun.current = false;

//     // 1. Si ya tenemos roomCode (Guest o volviendo a la página), salimos del estado de carga inmediatamente.
//     if (roomCode) {
//       setLoading(false);
//       return; 
//     }
    
//     // 2. Si no tenemos roomCode, debemos ser el Host. Verificar nombre.
//     if (!playerName) {
//         toast({
//             title: "Error",
//             description: "No se encontró el nombre de jugador. Volviendo a selección.",
//             variant: "destructive",
//         });
//         navigate("/");
//         return;
//     }
    
//     // 3. Flujo del HOST (Asíncrono)
//     const handleCreateAndJoin = async () => {
//       try {
//         setLoading(true); // Asegurar que el loading está activo durante la API call
//         const roomData = await createRoom();
//         const code = roomData.code;

//         const joinData = await joinRoom(code, playerName); 
        
//         // 4. Actualización exitosa
//         setRoomCode(code);
//         setPlayerId(joinData.playerId);
//       } catch (error) {
//         console.error("Error al crear sala:", error);
//         toast({
//             title: "Error crítico",
//             description: "No se pudo crear ni unir a la sala. Vuelve a intentarlo.",
//             variant: "destructive",
//         });
//         // Si falla la creación, redirigimos a join para que el usuario pueda intentarlo
//         navigate("/join"); 
//       } finally {
//         // La carga termina, sea éxito o fracaso (con navegación).
//         setLoading(false); 
//       }
//     };

//     handleCreateAndJoin();
//   }, [navigate, playerName]); // Dependencias: solo se ejecuta al inicio (isInitialRun)

//   // ------------------------------------------------
//   // 2️⃣ Cargar datos de la sala cada 1.5 segundos (Polling)
//   // ------------------------------------------------
//   useEffect(() => {
//     // Si no tenemos código de sala o estamos cargando, no hacemos polling
//     if (!roomCode || loading) return; 

//     const fetchData = async () => {
//       try {
//         const data = await getRoomData(roomCode);
//         setRoom(data);
//       } catch (err) {
//         // Manejo de error de polling 
//         console.error("Error de polling:", err);
//         toast({
//           title: "Sala Perdida",
//           description: "La sala ha dejado de existir o ha fallado el backend.",
//           variant: "destructive",
//         });
//         // Si el polling falla, asumimos que la sala ha muerto y navegamos a la página de unión.
//         navigate("/join");
//       }
//     };

//     fetchData();
//     const interval = setInterval(fetchData, 1500);

//     return () => clearInterval(interval);
//   }, [roomCode, toast, loading, navigate]); // También depende de loading para evitar polling durante la creación

//   // ------------------------------------------------
//   // 🧡 LOADING UI
//   // ------------------------------------------------
//   if (loading || !room) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-xl">
//         {loading ? "Creando Sala y uniéndote como Host..." : "Cargando datos de la sala..."}
//       </div>
//     );
//   }

//   const isHost = playerId === room.hostId;

//   // ------------------------------------------------
//   // 📦 RENDER LOBBY
//   // ------------------------------------------------
//   return (
//     <div className="min-h-screen p-4 bg-gradient-to-br from-background via-background to-secondary/5">
//       <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in-50 duration-700">

//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <Button variant="ghost" onClick={() => navigate("/")}>
//             <ArrowLeft className="mr-2 h-4 w-4" />
//             Volver
//           </Button>
//           <h1 className="text-3xl font-bold">Sala Online</h1>
//           <div className="w-24"></div>
//         </div>

//         {/* Room Code */}
//         <Card className="p-8 text-center space-y-4 border-2 border-secondary">
//           <h2 className="text-xl font-semibold text-muted-foreground">
//             Código de Sala
//           </h2>
//           <div className="text-6xl font-bold tracking-wider text-secondary">
//             {room.code}
//           </div>

//           <Button
//             onClick={async () => {
//               // Copiar código
//               document.execCommand('copy', false, roomCode);
//               toast({
//                 title: "¡Código copiado!",
//                 description: "Compártelo con tus amigos",
//               });
//             }}
//             variant="outline"
//             size="lg"
//             className="border-2 border-secondary hover:bg-secondary/10"
//           >
//             <Copy className="mr-2 h-5 w-5" />
//             Copiar Código
//           </Button>
//         </Card>

//         {/* Player List */}
//         <Card className="p-8 space-y-6">
//           <h2 className="text-xl font-bold">Jugadores Conectados</h2>

//           <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
//             {room.players.map((player) => (
//               <Card
//                 key={player.id}
//                 className={`p-4 ${
//                   player.id === room.hostId
//                     ? "border-primary"
//                     : "border-muted"
//                 }`}
//               >
//                 <div className="font-medium">{player.name}</div>
//                 {player.id === room.hostId && (
//                   <p className="text-xs text-primary font-bold">Host</p>
//                 )}
//               </Card>
//             ))}
//           </div>
//         </Card>

//         {/* Start Game Button */}
//         {isHost ? (
//           <Button
//             onClick={async () => {
//               try {
//                 // Asumo que startOnlineGame espera el roomCode en el body
//                 const result = await startOnlineGame(roomCode); 
//                 navigate("/role-assignment", {
//                   state: result,
//                 });
//               } catch (err) {
//                 toast({
//                   title: "Error",
//                   description: "No se pudo iniciar la partida",
//                   variant: "destructive",
//                 });
//               }
//             }}
//             size="lg"
//             className="w-full h-14 text-lg font-bold"
//           >
//             <Play className="mr-2 h-5 w-5" />
//             Iniciar Partida
//           </Button>
//         ) : (
//           <p className="text-center text-muted-foreground">
//             Esperando a que el host inicie la partida...
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default OnlineLobby;
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Copy, Play, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Importaciones de UI
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Label } from "@/components/ui/label"; 
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Users } from "lucide-react";

// ✅ CORRECCIÓN FINAL DE RUTAS: Usamos la sintaxis estándar de alias
import { getRoomData, startOnlineGame } from "@/services/onlineLobbyService"; 
import { createRoom, joinRoom } from "@/services/roomService"; 
import { getCategories } from "@/services/wordService"; 


interface RoomData {
  code: string;
  players: { id: string; name: string }[];
  hostId: string;
}

// Interfaz para las categorías de palabras
interface Category {
  name: string;
  words: string[];
}

const OnlineLobby = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const location = useLocation();

  const { 
    roomCode: initialRoomCode, 
    playerId: initialPlayerId, 
    playerName 
  } = location.state || {};
  
  const isInitialRun = useRef(true); 
  const [room, setRoom] = useState<RoomData | null>(null);
  
  // ✅ CORRECCIÓN CLAVE: Inicialización correcta para evitar N/A
  const [roomCode, setRoomCode] = useState(initialRoomCode || null);
  const [playerId, setPlayerId] = useState(initialPlayerId || null);
  const [loading, setLoading] = useState(true);

  // Estados de configuración de partida
  const [impostorCount, setImpostorCount] = useState("1");
  const [category, setCategory] = useState("todas");
  const [categories, setCategories] = useState<Category[]>([]);


  // ------------------------------------------------
  // 1️⃣ Cargar Categorías (Solo una vez)
  // ------------------------------------------------
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const cats = await getCategories(); 
        setCategories(cats);
      } catch (error) {
        toast({
          title: "Error",
          description: "No se pudieron cargar las categorías de palabras.",
          variant: "destructive",
        });
      }
    };
    loadCategories();
  }, [toast]);

  // ------------------------------------------------
  // 2️⃣ LÓGICA CLAVE: CREAR LA SALA SI NO EXISTE (Solo Host)
  // ------------------------------------------------
  useEffect(() => {
    // Si ya tenemos roomCode, terminamos la lógica de creación.
    if (roomCode) {
      setLoading(false);
      return; 
    }

    // Usamos el flag para asegurar que solo se intente crear una vez
    if (!isInitialRun.current) return;
    isInitialRun.current = false;
    
    // Si no tenemos nombre, redirigimos al inicio
    if (!playerName) {
        navigate("/");
        return;
    }
    
    const handleCreateAndJoin = async () => {
      try {
        setLoading(true); 
        
        // 1. Crear sala (Backend devuelve {code} del Host)
        const roomData = await createRoom();
        const code = roomData.code;

        // 2. Unirse a la sala como Host (para obtener el ID del Host)
        // El backend debe devolver {playerId}
        const joinData = await joinRoom(code, playerName); 
        
        // 3. Establecer los IDs. ESTA ES LA CORRECCIÓN CLAVE que soluciona el N/A
        setRoomCode(code);
        setPlayerId(joinData.playerId); 
      } catch (error) {
        console.error("Error al crear sala:", error);
        toast({
            title: "Error crítico",
            description: "No se pudo crear ni unir a la sala. Revisa CORS y Backend.",
            variant: "destructive",
        });
        navigate("/join"); 
      } finally {
        setLoading(false); 
      }
    };

    handleCreateAndJoin();
  }, [navigate, playerName, roomCode, toast]); 

  // ------------------------------------------------
  // 3️⃣ Cargar datos de la sala cada 1.5 segundos (Polling)
  // ------------------------------------------------
  useEffect(() => {
    // Solo hacemos polling si ya tenemos roomCode y hemos terminado de cargar la sala
    if (!roomCode || loading) return; 

    const fetchData = async () => {
      try {
        const data = await getRoomData(roomCode);
        setRoom(data);
      } catch (err) {
        console.error("Error de polling:", err);
        toast({
          title: "Sala Perdida",
          description: "La sala ha dejado de existir o ha fallado el backend.",
          variant: "destructive",
        });
        navigate("/join");
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 1500);

    return () => clearInterval(interval);
  }, [roomCode, toast, loading, navigate]); 

  // ------------------------------------------------
  // 🧡 LOADING UI
  // ------------------------------------------------
  if (loading || !room) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        {loading ? "Creando Sala y uniéndote como Host..." : "Cargando datos de la sala..."}
      </div>
    );
  }

  // ✅ LOGICA DE HOSTEO
  const isHost = playerId === room.hostId;
  // Mínimo 4 jugadores
  const canStart = room.players.length >= 4;

  // ------------------------------------------------
  // 📦 RENDER LOBBY
  // ------------------------------------------------
  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-background via-background to-secondary/5">
      <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in-50 duration-700">

        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver
          </Button>
          <h1 className="text-3xl font-bold">Sala Online</h1>
          <div className="w-24"></div>
        </div>

        {/* Room Code */}
        <Card className="p-8 text-center space-y-4 border-2 border-secondary">
          <h2 className="text-xl font-semibold text-muted-foreground">
            Código de Sala
          </h2>
          <div className="text-6xl font-bold tracking-wider text-secondary">
            {room.code}
          </div>

          <Button
            onClick={async () => {
              document.execCommand('copy', false, room.code);
              
              toast({
                title: "¡Código copiado!",
                description: "Compártelo con tus amigos",
              });
            }}
            variant="outline"
            size="lg"
            className="border-2 border-secondary hover:bg-secondary/10"
          >
            <Copy className="mr-2 h-5 w-5" />
            Copiar Código
          </Button>
        </Card>

        {/* Configuration and Players (Grid Layout) */}
        <div className="grid md:grid-cols-3 gap-6">
          
          {/* Player List */}
          <Card className="md:col-span-2 p-8 space-y-6">
            <h2 className="text-xl font-bold">Jugadores Conectados ({room.players.length}/12)</h2>
            
            {/* DEBUGGING IDs VISIBLES */}
            <Alert variant={isHost ? "default" : "destructive"}>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>DEBUG: IDs del Host</AlertTitle>
                <AlertDescription className="text-xs break-all">
                    ID Local (Tu ID): <strong>{playerId || "N/A"}</strong> <br/>
                    ID Host Reportado: <strong>{room.hostId}</strong>
                    {playerId !== room.hostId && (<p className="text-destructive font-bold mt-1">ERROR: Los IDs no coinciden. El botón no aparecerá.</p>)}
                </AlertDescription>
            </Alert>
            {/* FIN DEBUGGING */}


            <div className="grid sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto">
              {room.players.map((player) => (
                <Card
                  key={player.id}
                  className={`p-4 ${
                    player.id === room.hostId
                      ? "border-primary border-2 shadow-md"
                      : "border-muted"
                  }`}
                >
                  <div className="font-medium">{player.name}</div>
                  {player.id === room.hostId && (
                    <p className="text-xs text-primary font-bold">Host</p>
                  )}
                </Card>
              ))}
            </div>
          </Card>

          {/* Configuration (Solo para Host) */}
          {isHost && (
            <Card className="p-6 space-y-6">
              <div>
                <h2 className="text-xl font-bold">Configuración</h2>
                {!canStart && (
                  <p className="text-sm text-destructive mt-1">
                    Mínimo 4 jugadores para empezar.
                  </p>
                )}
              </div>

              {/* Impostores */}
              <div className="space-y-2">
                <Label htmlFor="impostor-select">Nº de impostores</Label>
                <Select value={impostorCount} onValueChange={setImpostorCount}>
                  <SelectTrigger id="impostor-select"><SelectValue placeholder="Selecciona" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Categoría */}
              <div className="space-y-2">
                <Label htmlFor="category-select">Categoría</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger id="category-select"><SelectValue placeholder="Selecciona" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todas">Todas</SelectItem>
                    {categories.map((cat) => (
                        <SelectItem key={cat.name} value={cat.name}>
                            {cat.name.charAt(0).toUpperCase() + cat.name.slice(1)}
                        </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </Card>
          )}

        </div>
        
        {/* Start Game Button (Below the grid) */}
        {isHost ? (
          <Button
            onClick={async () => {
              try {
                const numImpostors = parseInt(impostorCount);
                // Llamamos a la API de inicio de partida
                const result = await startOnlineGame(roomCode, numImpostors, category); 
                navigate("/role-assignment", {
                  state: result,
                });
              } catch (err) {
                console.error("Error al iniciar partida:", err);
                toast({
                  title: "Error",
                  description: "No se pudo iniciar la partida. Revisa el backend.",
                  variant: "destructive",
                });
              }
            }}
            size="lg"
            className="w-full h-14 text-lg font-bold"
            disabled={!canStart}
          >
            <Play className="mr-2 h-5 w-5" />
            Iniciar Partida
          </Button>
        ) : (
          <p className="text-center text-muted-foreground py-4">
            Esperando a que el host inicie la partida...
          </p>
        )}
      </div>
    </div>
  );
};

export default OnlineLobby;