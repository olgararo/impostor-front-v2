import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Gamepad2, Wifi } from "lucide-react";

const ModeSelection = () => {
    const navigate = useNavigate();

     // Deshabilitamos temporalmente el modo online, QUITAR CUANDO ESTE MODO ONLINE CONSTRUIDO
    // const isOnlineDisabled = true; 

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
                                // disabled={isOnlineDisabled}// QUITAR CUANDO ESTE MODO ONLINE CONSTRUIDO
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