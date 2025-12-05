import Header from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 flex flex-col items-center">
        <Card className="w-full max-w-md mt-10">
          <CardContent className="pt-6 text-center">
            <h1 className="text-2xl font-bold mb-4">Contact Page</h1>
            <p className="text-muted-foreground mb-6">
              General contact information goes here.
            </p>
            
            <div className="p-4 bg-muted rounded-md">
              <p className="mb-2 text-sm font-medium">Try specific contacts:</p>
              <div className="flex gap-4 justify-center">
                <Link href="/contact/123" className="text-primary hover:underline">Contact 123</Link>
                <Link href="/contact/456" className="text-primary hover:underline">Contact 456</Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
