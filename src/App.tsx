import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import LocationPage from "./pages/LocationPage";
import InteriorsPage from "./pages/InteriorsPage";
import AmenitiesPage from "./pages/AmenitiesPage";
import FloorplansPage from "./pages/FloorplansPage";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="/interiors" element={<InteriorsPage />} />
          <Route path="/amenities" element={<AmenitiesPage />} />
          <Route path="/floorplans" element={<FloorplansPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
