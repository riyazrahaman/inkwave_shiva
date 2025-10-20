import React from "react";
import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import ProductDetail from "./pages/ProductDetail";
import NotFound from "./pages/NotFound";
import Apparel from "./pages/Apparel";
import Business_needs from "./pages/Business_needs";
import Gifting from "./pages/Gifting";
import Stationery from "./pages/Stationery";
import Drink_wave from "./pages/Drink_wave";
import { StoreContextProvider } from "@/context/StoreContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <StoreContextProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/product" element={<ProductDetail />} />
            <Route path="/apparel" element={<Apparel />} />
            <Route path="/business-needs" element={<Business_needs />} />
            <Route path="/gifting" element={<Gifting />} />
            <Route path="/stationery" element={<Stationery />} />
            <Route path="/drink-wave" element={<Drink_wave />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </StoreContextProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

createRoot(document.getElementById("root")!).render(<App />);
