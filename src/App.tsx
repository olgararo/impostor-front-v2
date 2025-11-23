import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ModeSelection from "./pages/ModeSelection";
import LocalLobby from "./pages/LocalLobby";
import OnlineLobby from "./pages/OnlineLobby";
import JoinGame from "./pages/JoinGame";
import RoleAssignment from "./pages/RoleAssignment";
import GamePlay from "./pages/GamePlay";
import NotFound from "./pages/NotFound";
import RoundSetup from "./pages/RoundSetup";
import { WebSocketProvider } from "./WebSocketProvider";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <WebSocketProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/mode-selection" element={<ModeSelection />} />
            <Route path="/local-lobby" element={<LocalLobby />} />
            <Route path="/online-lobby" element={<OnlineLobby />} />
            <Route path="/join" element={<JoinGame />} />
            <Route path="/role-assignment" element={<RoleAssignment />} />
            <Route path="/gameplay" element={<GamePlay />} />
            <Route path="/round-setup" element={<RoundSetup />} />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </WebSocketProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
