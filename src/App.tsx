import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import Index from "./pages/Index.tsx";
import About from "./pages/About.tsx";
import Services from "./pages/Services.tsx";
import Industries from "./pages/Industries.tsx";
import ServiceDetail from "./pages/ServiceDetail.tsx";
import IndustryDetail from "./pages/IndustryDetail.tsx";
import Blogs from "./pages/Blogs.tsx";
import BlogDetail from "./pages/BlogDetail.tsx";
import Contact from "./pages/Contact.tsx";
import ThankYou from "./pages/ThankYou.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";
import AutomotiveComponentManufacturers from "./pages/AutomotiveComponentManufacturers.tsx";
import AutoPartsManufacturersIndia from "./pages/AutoPartsManufacturersIndia.tsx";
import PrecisionMachiningServices from "./pages/PrecisionMachiningServices.tsx";
import TubeBendingEndForming from "./pages/TubeBendingEndForming.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const LegacyServiceDetailRedirect = () => {
  const { serviceKey } = useParams();
  return <Navigate to={serviceKey ? `/capabilities/${serviceKey}` : "/capabilities"} replace />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/capabilities" element={<Services />} />
          <Route path="/capabilities/:serviceKey" element={<ServiceDetail />} />
          <Route path="/services" element={<Navigate to="/capabilities" replace />} />
          <Route path="/services/:serviceKey" element={<LegacyServiceDetailRedirect />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/industries/:industryKey" element={<IndustryDetail />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:blogKey" element={<BlogDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route
            path="/automotive-component-manufacturers"
            element={<AutomotiveComponentManufacturers />}
          />
          <Route
            path="/auto-parts-manufacturers-india"
            element={<AutoPartsManufacturersIndia />}
          />
          <Route
            path="/precision-machining-services"
            element={<PrecisionMachiningServices />}
          />
          <Route
            path="/tube-bending-end-forming-services"
            element={<TubeBendingEndForming />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;