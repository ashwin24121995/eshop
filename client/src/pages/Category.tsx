import { Link, useRoute } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { CURRENCY_SYMBOL } from "@/const";
import { Loader2 } from "lucide-react";

export default function Category() {
  const [, params] = useRoute("/category/:slug");
  const slug = params?.slug || "";

  const { data: categories = [] } = trpc.categories.list.useQuery();
  const category = categories.find((c) => c.slug === slug);

  const { data: products = [], isLoading } = trpc.products.list.useQuery(
    category ? { categoryId: category.id } : undefined,
    { enabled: !!category }
  );

  if (!category && !isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-20">
          <div className="container text-center">
            <h1 className="text-3xl font-bold mb-4">Category Not Found</h1>
            <Link href="/products">
              <Button>Browse All Products</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">{category?.name}</h1>
            {category?.description && (
              <p className="text-muted-foreground">{category.description}</p>
            )}
            <p className="text-sm text-muted-foreground mt-2">
              {products.length} {products.length === 1 ? 'product' : 'products'}
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground mb-4">No products in this category yet</p>
              <Link href="/products">
                <Button>Browse All Products</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => {
                const images = JSON.parse(product.images as string);
                const price = parseFloat(product.price as string);
                const originalPrice = product.originalPrice ? parseFloat(product.originalPrice as string) : null;
                const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

                return (
                  <Link key={product.id} href={`/product/${product.slug}`}>
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                      <CardContent className="p-4">
                        <div className="aspect-square relative mb-4 overflow-hidden rounded-lg bg-muted">
                          <img
                            src={images[0]}
                            alt={product.name}
                            className="object-cover w-full h-full hover:scale-105 transition-transform"
                          />
                          {discount > 0 && (
                            <div className="absolute top-2 right-2 bg-secondary text-secondary-foreground px-2 py-1 rounded-md text-xs font-bold">
                              {discount}% OFF
                            </div>
                          )}
                          {product.stock === 0 && (
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                              <span className="text-white font-bold">Out of Stock</span>
                            </div>
                          )}
                        </div>
                        <h3 className="font-semibold mb-2 line-clamp-2">{product.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                          {product.description}
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-primary">
                            {CURRENCY_SYMBOL}{price.toLocaleString('en-IN')}
                          </span>
                          {originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              {CURRENCY_SYMBOL}{originalPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
