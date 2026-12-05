import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import TaskManager from "./components/TaskManager";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Hero />
      <Features />
      <TaskManager />
      <Footer />
    </div>
  );
}