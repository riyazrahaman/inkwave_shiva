import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="font-['Integral_CF'] text-6xl md:text-8xl font-bold mb-4">404</h1>
          <h2 className="font-['Integral_CF'] text-2xl md:text-4xl font-bold mb-4">
            Page Not Found
          </h2>
          <p className="text-black/60 mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link to="/">
            <Button className="bg-black text-white rounded-full px-14 py-6 text-base font-medium hover:bg-black/90 h-auto">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
