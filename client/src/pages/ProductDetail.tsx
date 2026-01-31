import { useState, useEffect } from "react";
import { Link, useRoute } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { trpc } from "@/lib/trpc";
import { CURRENCY_SYMBOL, COMPANY_INFO } from "@/const";
import { Loader2, ShoppingCart, Check, Minus, Plus, Truck, RotateCcw, Shield, Package, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:slug");
  const slug = params?.slug || "";
  const { isAuthenticated } = useAuth();

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState<"description" | "specifications" | "return">("description");

  const { data: product, isLoading } = trpc.products.getBySlug.useQuery({ slug });
  const { data: allProducts = [] } = trpc.products.list.useQuery();
  const addToCartMutation = trpc.cart.add.useMutation();
  const utils = trpc.useUtils();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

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

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-20">
          <div className="container text-center">
            <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
            <Link href="/products">
              <Button>Browse All Products</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const images = JSON.parse(product.images as string);
  const price = parseFloat(product.price as string);
  const originalPrice = product.originalPrice ? parseFloat(product.originalPrice as string) : null;
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
  const sizes = product.sizes ? JSON.parse(product.sizes as string) : [];
  const specifications = product.specifications ? JSON.parse(product.specifications as string) : {};

  // Get related products from same category
  const relatedProducts = allProducts
    .filter(p => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error("Please login to add items to cart");
      window.location.href = "/login";
      return;
    }

    if (sizes.length > 0 && !selectedSize) {
      toast.error("Please select a size");
      return;
    }

    try {
      await addToCartMutation.mutateAsync({
        productId: product.id,
        quantity,
        selectedSize: selectedSize || undefined,
      });
      
      utils.cart.get.invalidate();
      toast.success("Added to cart successfully!");
    } catch (error: any) {
      toast.error(error.message || "Failed to add to cart");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="border-b bg-muted/30">
          <div className="container py-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/">
                <a className="hover:text-foreground">Home</a>
              </Link>
              <span>/</span>
              <Link href="/products">
                <a className="hover:text-foreground">Products</a>
              </Link>
              <span>/</span>
              <span className="text-foreground font-medium">{product.name}</span>
            </div>
          </div>
        </div>

        {/* Product Detail Section */}
        <div className="container py-8">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Left: Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square border-2 rounded-lg overflow-hidden bg-white">
                {discount > 0 && (
                  <Badge className="absolute top-4 left-4 z-10 bg-red-600 text-white text-base px-3 py-1">
                    -{discount}%
                  </Badge>
                )}
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-contain p-8"
                />
              </div>

              {/* Thumbnail Images */}
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {images.map((img: string, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`aspect-square border-2 rounded-lg overflow-hidden bg-white hover:border-primary transition-colors ${
                        selectedImage === idx ? "border-primary" : "border-border"
                      }`}
                    >
                      <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-contain p-2" />
                    </button>
                  ))}
                </div>
              )}

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>100% Authentic</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Truck className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>Free Shipping ₹2000+</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <RotateCcw className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>7-Day Returns</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Package className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>Cash on Delivery</span>
                </div>
              </div>
            </div>

            {/* Right: Product Info */}
            <div className="space-y-6">
              {/* Product Title & Price */}
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-3">{product.name}</h1>
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="text-4xl font-bold text-primary">{CURRENCY_SYMBOL}{price.toLocaleString('en-IN')}</span>
                  {originalPrice && (
                    <>
                      <span className="text-xl text-muted-foreground line-through">
                        {CURRENCY_SYMBOL}{originalPrice.toLocaleString('en-IN')}
                      </span>
                      <Badge variant="secondary" className="bg-green-100 text-green-800 text-sm px-2 py-1">
                        Save {CURRENCY_SYMBOL}{(originalPrice - price).toLocaleString('en-IN')}
                      </Badge>
                    </>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">(Inclusive of all taxes)</p>
              </div>

              <Separator />

              {/* Short Description */}
              <div>
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-2">
                {product.stock && product.stock > 0 ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                    <span className="text-green-600 font-medium">In Stock - Ready to Ship</span>
                  </>
                ) : (
                  <span className="text-red-600 font-medium">Out of Stock</span>
                )}
              </div>

              <Separator />

              {/* Size Selection */}
              {sizes.length > 0 && (
                <div>
                  <label className="block text-sm font-semibold mb-3">Select Size:</label>
                  <div className="flex flex-wrap gap-2">
                    {sizes.map((size: string) => (
                      <Button
                        key={size}
                        variant={selectedSize === size ? "default" : "outline"}
                        onClick={() => setSelectedSize(size)}
                        className="min-w-[70px]"
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div>
                <label className="block text-sm font-semibold mb-3">Quantity:</label>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-16 text-center font-semibold text-lg">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={quantity >= (product.stock || 0)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <Button
                  size="lg"
                  className="w-full text-lg py-6"
                  onClick={handleAddToCart}
                  disabled={!product.stock || product.stock === 0 || addToCartMutation.isPending}
                >
                  {addToCartMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Adding to Cart...
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="mr-2 h-5 w-5" />
                      Add to Cart
                    </>
                  )}
                </Button>
              </div>

              {/* Delivery Info Card */}
              <Card className="bg-muted/30">
                <CardContent className="p-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <Truck className="h-6 w-6 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-base">Free Delivery</p>
                      <p className="text-sm text-muted-foreground">On orders above ₹2000. Delivery within 5-7 business days.</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-start gap-3">
                    <Package className="h-6 w-6 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-base">Cash on Delivery Available</p>
                      <p className="text-sm text-muted-foreground">Pay when you receive your order at your doorstep.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="mt-16">
            <div className="border-b">
              <div className="flex gap-8">
                <button
                  onClick={() => setActiveTab("description")}
                  className={`px-4 py-4 font-semibold border-b-2 transition-colors ${
                    activeTab === "description"
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Description
                </button>
                <button
                  onClick={() => setActiveTab("specifications")}
                  className={`px-4 py-4 font-semibold border-b-2 transition-colors ${
                    activeTab === "specifications"
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Specifications
                </button>
                <button
                  onClick={() => setActiveTab("return")}
                  className={`px-4 py-4 font-semibold border-b-2 transition-colors ${
                    activeTab === "return"
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Return Policy
                </button>
              </div>
            </div>

            <div className="py-10">
              {/* Description Tab */}
              {activeTab === "description" && (
                <div className="max-w-4xl">
                  <h3 className="text-2xl font-bold mb-6">Product Description</h3>
                  <p className="text-gray-700 leading-relaxed text-base mb-6">
                    {product.description}
                  </p>
                  
                  <h4 className="text-xl font-semibold mt-8 mb-4">Features & Benefits:</h4>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>Premium quality construction designed for professional and amateur cricket players</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>Engineered for optimal performance, durability, and long-lasting use in all playing conditions</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>Meets international cricket standards and regulations set by ICC and BCCI</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>Suitable for all skill levels from beginners to advanced players</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>Backed by manufacturer warranty and our quality assurance guarantee</span>
                    </li>
                  </ul>

                  <div className="mt-8 p-5 bg-blue-50 border border-blue-200 rounded-lg">
                    <h6 className="font-semibold text-base mb-2">Product Compliance & Authenticity:</h6>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      All products sold by <strong>{COMPANY_INFO.name}</strong> are 100% authentic and sourced 
                      directly from authorized distributors and manufacturers. This product complies with Indian 
                      quality standards and regulations. <strong>GST: {COMPANY_INFO.gst}</strong>
                    </p>
                  </div>
                </div>
              )}

              {/* Specifications Tab */}
              {activeTab === "specifications" && (
                <div className="max-w-4xl">
                  <h3 className="text-2xl font-bold mb-6">Technical Specifications</h3>
                  <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
                    {Object.keys(specifications).length > 0 ? (
                      Object.entries(specifications).map(([key, value]) => (
                        <div key={key} className="flex justify-between py-3 border-b">
                          <span className="font-semibold text-gray-900">{key}:</span>
                          <span className="text-gray-700">{value as string}</span>
                        </div>
                      ))
                    ) : (
                      <>
                        <div className="flex justify-between py-3 border-b">
                          <span className="font-semibold text-gray-900">Category:</span>
                          <span className="text-gray-700">Cricket Equipment</span>
                        </div>
                        <div className="flex justify-between py-3 border-b">
                          <span className="font-semibold text-gray-900">Material:</span>
                          <span className="text-gray-700">Premium Grade</span>
                        </div>
                        <div className="flex justify-between py-3 border-b">
                          <span className="font-semibold text-gray-900">Country of Origin:</span>
                          <span className="text-gray-700">India</span>
                        </div>
                        <div className="flex justify-between py-3 border-b">
                          <span className="font-semibold text-gray-900">Warranty:</span>
                          <span className="text-gray-700">Manufacturer Warranty</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Return Policy Tab */}
              {activeTab === "return" && (
                <div className="max-w-4xl">
                  <h3 className="text-2xl font-bold mb-6">Return & Exchange Policy</h3>
                  <Card className="bg-amber-50 border-amber-200">
                    <CardContent className="p-6 space-y-6">
                      <div className="flex items-start gap-4">
                        <RotateCcw className="h-8 w-8 text-amber-600 mt-1 flex-shrink-0" />
                        <div className="flex-1">
                          <h5 className="font-bold text-xl mb-3">7-Day Return Policy</h5>
                          <p className="text-gray-700 leading-relaxed mb-4">
                            We offer a hassle-free 7-day return policy from the date of delivery. If you're not completely 
                            satisfied with your purchase, you can return the product for a full refund or exchange.
                          </p>
                          
                          <h6 className="font-semibold text-lg mt-6 mb-3">Return Eligibility:</h6>
                          <ul className="space-y-2 text-gray-700 ml-4">
                            <li className="flex items-start gap-2">
                              <span className="text-amber-600 font-bold">•</span>
                              <span>Product must be unused and in original condition with no signs of wear</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-amber-600 font-bold">•</span>
                              <span>Original packaging, tags, and labels must be intact and undamaged</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-amber-600 font-bold">•</span>
                              <span>Return request must be initiated within 7 days of delivery</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-amber-600 font-bold">•</span>
                              <span>Product should not show any signs of use, damage, or alteration</span>
                            </li>
                          </ul>

                          <h6 className="font-semibold text-lg mt-6 mb-3">Return Procedure:</h6>
                          <ol className="space-y-3 text-gray-700">
                            <li className="flex gap-3">
                              <span className="font-bold text-amber-600 flex-shrink-0">Step 1:</span>
                              <span>Contact our customer support team at <strong>{COMPANY_INFO.contact.phone}</strong> or email us at <strong>{COMPANY_INFO.contact.email}</strong> to initiate the return process.</span>
                            </li>
                            <li className="flex gap-3">
                              <span className="font-bold text-amber-600 flex-shrink-0">Step 2:</span>
                              <span>Provide your order number, product details, and reason for return to our support team.</span>
                            </li>
                            <li className="flex gap-3">
                              <span className="font-bold text-amber-600 flex-shrink-0">Step 3:</span>
                              <span>Our team will verify your request and initiate the return pickup from your registered delivery address.</span>
                            </li>
                            <li className="flex gap-3">
                              <span className="font-bold text-amber-600 flex-shrink-0">Step 4:</span>
                              <span>Pack the product securely in its original packaging with all accessories, tags, and documentation.</span>
                            </li>
                            <li className="flex gap-3">
                              <span className="font-bold text-amber-600 flex-shrink-0">Step 5:</span>
                              <span>Hand over the product to our delivery partner during the scheduled pickup time.</span>
                            </li>
                            <li className="flex gap-3">
                              <span className="font-bold text-amber-600 flex-shrink-0">Step 6:</span>
                              <span>Once the product passes our quality check, refund will be processed within 5-7 business days to your original payment method.</span>
                            </li>
                          </ol>

                          <div className="mt-6 p-4 bg-white rounded-lg border-2 border-amber-300">
                            <p className="text-sm font-medium text-amber-900 leading-relaxed">
                              <strong>Important Note:</strong> Return shipping is completely free for defective, damaged, or incorrect products. 
                              For returns due to other reasons (change of mind, size issues, etc.), shipping charges may apply as per our policy. 
                              Refunds for Cash on Delivery orders will be processed via bank transfer to your provided account details.
                            </p>
                          </div>

                          <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-300">
                            <h6 className="font-semibold text-base mb-2 text-green-900">Need Help?</h6>
                            <p className="text-sm text-green-800">
                              Our customer support team is available Monday to Saturday, 10 AM to 7 PM IST. 
                              Call us at <strong>{COMPANY_INFO.contact.phone}</strong> or email <strong>{COMPANY_INFO.contact.email}</strong> for any queries regarding returns or exchanges.
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>

          {/* Related Products - You May Also Like */}
          {relatedProducts.length > 0 && (
            <div className="mt-20">
              <h2 className="text-3xl font-bold mb-8">You May Also Like</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => {
                  const relatedPrice = parseFloat(relatedProduct.price as string);
                  const relatedOriginalPrice = relatedProduct.originalPrice ? parseFloat(relatedProduct.originalPrice as string) : null;
                  const relatedDiscount = relatedOriginalPrice
                    ? Math.round(((relatedOriginalPrice - relatedPrice) / relatedOriginalPrice) * 100)
                    : 0;
                  const relatedImages = JSON.parse(relatedProduct.images as string);

                  return (
                    <Link key={relatedProduct.id} href={`/product/${relatedProduct.slug}`}>
                      <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer h-full">
                        <div className="relative aspect-square overflow-hidden rounded-t-lg bg-white">
                          {relatedDiscount > 0 && (
                            <Badge className="absolute top-3 right-3 z-10 bg-red-600 text-white">
                              -{relatedDiscount}%
                            </Badge>
                          )}
                          <img
                            src={relatedImages[0]}
                            alt={relatedProduct.name}
                            className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold text-sm mb-2 line-clamp-2 min-h-[40px]">{relatedProduct.name}</h3>
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <span className="font-bold text-lg text-primary">{CURRENCY_SYMBOL}{relatedPrice.toLocaleString('en-IN')}</span>
                            {relatedOriginalPrice && (
                              <span className="text-xs text-muted-foreground line-through">
                                {CURRENCY_SYMBOL}{relatedOriginalPrice.toLocaleString('en-IN')}
                              </span>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
