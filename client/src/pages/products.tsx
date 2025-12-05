import Header from "@/components/Header";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function Products() {
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://dummyjson.com/products/1')
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-3xl font-bold text-center mb-8">Featured Product</h1>
        
        {loading ? (
          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-48 w-full rounded-md mb-4" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-full mb-2" />
            </CardContent>
          </Card>
        ) : product ? (
          <Card className="overflow-hidden">
            <div className="aspect-video w-full bg-muted flex items-center justify-center relative overflow-hidden">
               <img 
                 src={product.thumbnail} 
                 alt={product.title} 
                 className="object-cover w-full h-full hover:scale-105 transition-transform duration-500" 
               />
               <Badge className="absolute top-4 right-4 text-lg px-3 py-1">
                 ${product.price}
               </Badge>
            </div>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl mb-1">{product.title}</CardTitle>
                  <CardDescription>{product.brand} - {product.category}</CardDescription>
                </div>
                <div className="flex gap-1">
                   {/* Stars placeholder */}
                   <span className="text-yellow-500">★★★★☆</span>
                   <span className="text-muted-foreground text-sm">({product.rating})</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="text-center p-8">Failed to load product.</div>
        )}
      </div>
    </div>
  );
}
