import Header from "@/components/Header";
import Child from "@/components/Child";
import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [states] = useState(['Tozeur', 'Gafsa', 'Tunis']);
  const [, setLocation] = useLocation();

  function gotoLogin() {
    setLocation('/login');
  }

  function gotoContact() {
    setLocation('/contact');
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      
      <main className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
          Full Stack Development Demo
        </h1>
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
          This application demonstrates the concepts from the tutorial: Routing, Components, Props, and API calls.
        </p>

        <div className="flex justify-center gap-4 mb-12">
          <Button 
            onClick={gotoLogin} 
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-md shadow-md transition-all hover:shadow-lg"
          >
            Login Page
          </Button>
          
          <Button 
            onClick={gotoContact} 
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-md shadow-md transition-all hover:shadow-lg"
          >
            Contact Page
          </Button>
        </div>

        <div className="border-t border-border pt-10">
          <h2 className="text-2xl font-semibold mb-4">Data Sharing Demo</h2>
          <Child states={states} />
        </div>
      </main>
    </div>
  );
}
