// // import { Button } from "@/components/ui/button";
// // import { Card } from "@/components/ui/card";
// // import { useNavigate } from "react-router-dom";
// // import { Smartphone, Globe, ArrowLeft, Users, LogIn } from "lucide-react";

// // const ModeSelection = () => {
// //   const navigate = useNavigate();

// //   return (
// //     <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-primary/5">
// //       <div className="w-full max-w-2xl space-y-8 animate-in fade-in-50 duration-700">

// //         {/* Back Button */}
// //         <Button variant="ghost" onClick={() => navigate("/")}>
// //           <ArrowLeft className="mr-2 h-4 w-4" />
// //           Volver
// //         </Button>

// //         {/* Title */}
// //         <div className="text-center space-y-2">
// //           <h1 className="text-4xl font-bold">Selecciona el Modo</h1>
// //           <p className="text-muted-foreground text-lg">
// //             ¿Cómo quieres jugar?
// //           </p>
// //         </div>

// //         {/* Mode Cards */}
// //         <div className="grid md:grid-cols-2 gap-6">

// //           {/* LOCAL MODE */}
// //           <Card
// //             onClick={() =>
// //               navigate("/local-lobby", {
// //                 state: { mode: "local" }
// //               })
// //             }
// //             className="p-8 space-y-6 border-2 hover:border-primary cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
// //           >
// //             <div className="flex flex-col items-center text-center space-y-4">
// //               <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
// //                 <Smartphone className="h-12 w-12 text-primary" />
// //               </div>

// //               <div className="space-y-2">
// //                 <h2 className="text-2xl font-bold">Partida Local</h2>
// //                 <p className="text-muted-foreground">
// //                   Juega pasando el dispositivo entre los jugadores.
// //                 </p>
// //               </div>
// //             </div>
// //           </Card>

// //           {/* ONLINE MODE */}
// //           <Card className="p-8 space-y-6 border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg hover:shadow-secondary/20">
// //             <div className="flex flex-col items-center text-center space-y-5">

// //               <div className="p-4 rounded-full bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
// //                 <Globe className="h-12 w-12 text-secondary" />
// //               </div>

// //               <div className="space-y-2">
// //                 <h2 className="text-2xl font-bold">Partida Online</h2>
// //                 <p className="text-muted-foreground">
// //                   Juega con amigos desde distintos dispositivos.
// //                 </p>
// //               </div>

// //               {/* Buttons for online actions */}
// //               <div className="w-full space-y-3 pt-4">

// //                 {/* CREATE ROOM */}
// //                 <Button
// //                   onClick={() =>
// //                     navigate("/online-lobby", {
// //                       state: { mode: "online" }
// //                     })
// //                   }
// //                   className="w-full h-12 text-lg font-semibold"
// //                 >
// //                   <Users className="mr-2 h-5 w-5" />
// //                   Crear Sala
// //                 </Button>

// //                 {/* JOIN ROOM */}
// //                 <Button
// //                   onClick={() =>
// //                     navigate("/join", {
// //                       state: { mode: "online" }
// //                     })
// //                   }
// //                   variant="secondary"
// //                   className="w-full h-12 text-lg font-semibold"
// //                 >
// //                   <LogIn className="mr-2 h-5 w-5" />
// //                   Unirse a una Sala
// //                 </Button>

// //               </div>
// //             </div>
// //           </Card>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ModeSelection;
// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { useNavigate } from "react-router-dom";
// import { Smartphone, Globe, ArrowLeft, Users, LogIn } from "lucide-react";
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// const ModeSelection = () => {
//   const navigate = useNavigate();
//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [hostName, setHostName] = useState("");

//   const handleCreateRoomClick = () => {
//     setIsDialogOpen(true);
//   };

//   const handleCreateHost = () => {
//     if (hostName.trim().length > 0) {
//       // Navegamos al Lobby Online, pasando el nombre del Host
//       navigate("/online-lobby", {
//         state: { mode: "online", playerName: hostName.trim() },
//       });
//       setIsDialogOpen(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-primary/5">
//       <div className="w-full max-w-2xl space-y-8 animate-in fade-in-50 duration-700">

//         {/* Back Button */}
//         <Button variant="ghost" onClick={() => navigate("/")}>
//           <ArrowLeft className="mr-2 h-4 w-4" />
//           Volver
//         </Button>

//         {/* Title */}
//         <div className="text-center space-y-2">
//           <h1 className="text-4xl font-bold">Selecciona el Modo</h1>
//           <p className="text-muted-foreground text-lg">
//             ¿Cómo quieres jugar?
//           </p>
//         </div>

//         {/* Mode Cards */}
//         <div className="grid md:grid-cols-2 gap-6">

//           {/* LOCAL MODE */}
//           <Card
//             onClick={() =>
//               navigate("/local-lobby", {
//                 state: { mode: "local" }
//               })
//             }
//             className="p-8 space-y-6 border-2 hover:border-primary cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
//           >
//             <div className="flex flex-col items-center text-center space-y-4">
//               <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
//                 <Smartphone className="h-12 w-12 text-primary" />
//               </div>

//               <div className="space-y-2">
//                 <h2 className="text-2xl font-bold">Partida Local</h2>
//                 <p className="text-muted-foreground">
//                   Juega pasando el dispositivo entre los jugadores.
//                 </p>
//               </div>
//             </div>
//           </Card>

//           {/* ONLINE MODE */}
//           <Card className="p-8 space-y-6 border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg hover:shadow-secondary/20">
//             <div className="flex flex-col items-center text-center space-y-5">

//               <div className="p-4 rounded-full bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
//                 <Globe className="h-12 w-12 text-secondary" />
//               </div>

//               <div className="space-y-2">
//                 <h2 className="text-2xl font-bold">Partida Online</h2>
//                 <p className="text-muted-foreground">
//                   Juega con amigos desde distintos dispositivos.
//                 </p>
//               </div>

//               {/* Buttons for online actions */}
//               <div className="w-full space-y-3 pt-4">

//                 {/* CREATE ROOM - Ahora abre el modal */}
//                 <Button
//                   onClick={handleCreateRoomClick}
//                   className="w-full h-12 text-lg font-semibold"
//                 >
//                   <Users className="mr-2 h-5 w-5" />
//                   Crear Sala
//                 </Button>

//                 {/* JOIN ROOM - Ruta corregida a /join */}
//                 <Button
//                   onClick={() =>
//                     navigate("/join", { // ✅ CORREGIDO: Ruta a /join
//                       state: { mode: "online" }
//                     })
//                   }
//                   variant="secondary"
//                   className="w-full h-12 text-lg font-semibold"
//                 >
//                   <LogIn className="mr-2 h-5 w-5" />
//                   Unirse a una Sala
//                 </Button>

//               </div>
//             </div>
//           </Card>
//         </div>
//       </div>

//       {/* ------------------------------------------- */}
//       {/* DIALOGO PARA INTRODUCIR NOMBRE DEL HOST */}
//       {/* ------------------------------------------- */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent className="sm:max-w-[425px]">
//           <DialogHeader>
//             <DialogTitle>Nombre del Host</DialogTitle>
//             <DialogDescription>
//               Introduce el nombre que usarás en la partida.
//             </DialogDescription>
//           </DialogHeader>
//           <div className="space-y-4 py-4">
//             <Label htmlFor="hostName">Tu Nombre</Label>
//             <Input
//               id="hostName"
//               placeholder="Ej: Jugador Principal"
//               value={hostName}
//               onChange={(e) => setHostName(e.target.value)}
//               onKeyDown={(e) => e.key === 'Enter' && handleCreateHost()}
//               className="h-10 text-lg"
//             />
//           </div>
//           <DialogFooter>
//             <Button 
//               onClick={handleCreateHost} 
//               disabled={hostName.trim().length === 0}
//             >
//               Crear Sala
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// };

// export default ModeSelection;

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Gamepad2, Wifi } from "lucide-react";

const ModeSelection = () => {
    const navigate = useNavigate();

    return (
        // Uses the global dark background
        <div className="min-h-screen flex items-center justify-center p-4 bg-background">
            <div className="w-full max-w-md space-y-6 animate-in fade-in-50 duration-700">
                <h1 className="text-4xl font-extrabold text-center text-primary tracking-tight">
                    Seleccionar Modo
                </h1>
                <p className="text-center text-muted-foreground">
                    Elige cómo quieres jugar
                </p>

                <div className="grid grid-cols-1 gap-6">
                    {/* Card 1: Local Game Mode (uses --card background) */}
                    <Card className="hover:border-primary transition-all duration-300 shadow-xl border-2 backdrop-blur-sm bg-card/50">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            {/* Icon color uses the primary color (Cian) */}
                            <CardTitle className="text-2xl font-bold">Partida Local</CardTitle>
                            <Gamepad2 className="h-8 w-8 text-primary" />
                        </CardHeader>
                        <CardContent>
                            <CardDescription className="text-muted-foreground">
                                Juega con amigos en el mismo dispositivo, pasando el teléfono.
                            </CardDescription>
                        </CardContent>
                        <CardFooter>
                            <Button 
                                className="w-full h-12 text-lg font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/50" 
                                onClick={() => navigate("/local-lobby")}
                            >
                                Iniciar Local
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Card 2: Online Game Mode */}
                    <Card className="hover:border-secondary transition-all duration-300 shadow-xl border-2 backdrop-blur-sm bg-card/50">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-2xl font-bold">Partida Online</CardTitle>
                            {/* Icon color uses the secondary color (Púrpura/Magenta) */}
                            <Wifi className="h-8 w-8 text-secondary" />
                        </CardHeader>
                        <CardContent>
                            <CardDescription className="text-muted-foreground">
                                Crea una sala o únete a una existente para jugar con amigos de forma remota.
                            </CardDescription>
                        </CardContent>
                        <CardFooter>
                            {/* Button uses the secondary variant for a different look */}
                            <Button 
                                variant="secondary"
                                className="w-full h-12 text-lg font-semibold shadow-lg shadow-secondary/30 hover:shadow-secondary/50" 
                                onClick={() => navigate("/online-lobby")}
                            >
                                Iniciar Online
                            </Button>
                        </CardFooter>
                    </Card>
                </div>

                {/* Back button */}
                <Button 
                    variant="link" 
                    className="w-full mt-4 text-muted-foreground hover:text-primary"
                    onClick={() => navigate("/")}
                >
                    Volver a Inicio
                </Button>
            </div>
        </div>
    );
}

export default ModeSelection;