import Header from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";

export default function Login() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 flex justify-center">
        <Card className="w-full max-w-md mt-10">
          <CardContent className="pt-6">
            <h1 className="text-2xl font-bold text-center mb-4">Login Page</h1>
            <p className="text-center text-muted-foreground">
              This is a placeholder for the login form.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
