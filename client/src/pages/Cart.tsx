import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { CURRENCY_SYMBOL } from "@/const";
import { Loader2, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

export default function Cart() {
  const { data: cartItems = [], isLoading } = trpc.cart.get.useQuery();
  const updateCartMutation = trpc.cart.update.useMutation();
  const removeCartMutation = trpc.cart.remove.useMutation();
  const utils = trpc.useUtils();

  const handleUpdateQuantity = async (cartItemId: number, newQuantity: number) => {
    try {
      await updateCartMutation.mutateAsync({ cartItemId, quantity: newQuantity });
      utils.cart.get.invalidate();
    } catch (error: any) {
      toast.error(error.message || "Failed to update quantity");
    }
  };

  const handleRemove = async (cartItemId: number) => {
    try {
      await removeCartMutation.mutateAsync({ cartItemId });
      utils.cart.get.invalidate();
      toast.success("Item removed from cart");
    } catch (error: any) {
      toast.error(error.message || "Failed to remove item");
    }
  };

  const subtotal = cartItems.reduce((sum, item) => {
    const price = item.product ? parseFloat(item.product.price as string) : 0;
    return sum + price * (item.quantity || 0);
  }, 0);

  const shipping = subtotal >= 2000 ? 0 : 100;
  const total = subtotal + shipping;

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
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
          <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

          {cartItems.length === 0 ? (
            <Card>
              <CardContent className="py-16 text-center">
                <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
                <p className="text-muted-foreground mb-6">
                  Add some cricket equipment to get started!
                </p>
                <Link href="/products">
                  <Button size="lg">Continue Shopping</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => {
                  if (!item.product) return null;
                  
                  const images = JSON.parse(item.product.images as string);
                  const price = parseFloat(item.product.price as string);
                  const itemTotal = price * (item.quantity || 0);

                  return (
                    <Card key={item.id}>
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <Link href={`/product/${item.product.slug}`}>
                            <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                              <img
                                src={images[0]}
                                alt={item.product.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </Link>

                          <div className="flex-1">
                            <Link href={`/product/${item.product.slug}`}>
                              <h3 className="font-semibold mb-1 hover:text-primary">
                                {item.product.name}
                              </h3>
                            </Link>
                            {item.size && (
                              <p className="text-sm text-muted-foreground mb-2">
                                Size: {item.size}
                              </p>
                            )}
                            <p className="font-bold text-primary">
                              {CURRENCY_SYMBOL}{price.toLocaleString('en-IN')}
                            </p>
                          </div>

                          <div className="flex flex-col items-end justify-between">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleRemove(item.id)}
                              disabled={removeCartMutation.isPending}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>

                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => handleUpdateQuantity(item.id, Math.max(1, (item.quantity || 1) - 1))}
                                disabled={updateCartMutation.isPending || (item.quantity || 1) <= 1}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-8 text-center font-semibold">
                                {item.quantity}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => handleUpdateQuantity(item.id, (item.quantity || 1) + 1)}
                                disabled={updateCartMutation.isPending}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>

                            <p className="font-bold">
                              {CURRENCY_SYMBOL}{itemTotal.toLocaleString('en-IN')}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Order Summary */}
              <div>
                <Card className="sticky top-24">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="font-semibold">
                          {CURRENCY_SYMBOL}{subtotal.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Shipping</span>
                        <span className="font-semibold">
                          {shipping === 0 ? (
                            <span className="text-primary">FREE</span>
                          ) : (
                            `${CURRENCY_SYMBOL}${shipping}`
                          )}
                        </span>
                      </div>
                      {subtotal < 2000 && subtotal > 0 && (
                        <p className="text-xs text-muted-foreground">
                          Add {CURRENCY_SYMBOL}{(2000 - subtotal).toLocaleString('en-IN')} more for free shipping
                        </p>
                      )}
                    </div>

                    <div className="border-t pt-4 mb-6">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold">Total</span>
                        <span className="text-2xl font-bold text-primary">
                          {CURRENCY_SYMBOL}{total.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    <Link href="/checkout">
                      <Button size="lg" className="w-full">
                        Proceed to Checkout
                      </Button>
                    </Link>

                    <Link href="/products">
                      <Button variant="outline" className="w-full mt-2">
                        Continue Shopping
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
