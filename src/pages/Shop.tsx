import Layout from "@/components/layout/Layout";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart } from "lucide-react";

import productLoungeChairBlue from "@/assets/product-lounge-chair-blue.png";
import productDiningChairBlack from "@/assets/product-dining-chair-black.png";
import productSofaBeige from "@/assets/product-sofa-beige.png";
import productLoungeChairBrown from "@/assets/product-lounge-chair-brown.png";
import productCoffeeTableMarble from "@/assets/product-coffee-table-marble.png";
import productSideboardOak from "@/assets/product-sideboard-oak.png";
import productSideTableOak from "@/assets/product-side-table-oak.png";
import productDiningTableWalnut from "@/assets/product-dining-table-walnut.png";
import productWallMirror from "@/assets/product-wall-mirror-gold.png";
import productCeramicVases from "@/assets/product-ceramic-vases.png";
import productWallArt from "@/assets/product-wall-art.png";
import productCandleSet from "@/assets/product-candle-set.png";
import productThrowBlanket from "@/assets/product-throw-blanket.png";
import productCushionSet from "@/assets/product-cushion-set.png";
import productTableLamp from "@/assets/product-table-lamp.png";
import productBookshelf from "@/assets/product-bookshelf.png";
import productStorageBaskets from "@/assets/product-storage-baskets.png";
import productPlantPots from "@/assets/product-plant-pots.png";
import productBrassTray from "@/assets/product-brass-tray.png";
import productFloorRug from "@/assets/product-floor-rug.png";

const products = [
  { name: "Lounge Chair — Blue", price: "$620", priceNum: 620, image: productLoungeChairBlue, slug: "lounge-chair-blue" },
  { name: "Dining Chair — Black", price: "$480", priceNum: 480, image: productDiningChairBlack, slug: "dining-chair-black" },
  { name: "Sofa — Beige", price: "$1,680", priceNum: 1680, image: productSofaBeige, slug: "sofa-beige" },
  { name: "Lounge Chair — Brown", price: "$620", priceNum: 620, image: productLoungeChairBrown, slug: "lounge-chair-brown" },
  { name: "Coffee Table — Marble", price: "$740", priceNum: 740, image: productCoffeeTableMarble, slug: "coffee-table-marble" },
  { name: "Sideboard — Oak", price: "$980", priceNum: 980, image: productSideboardOak, slug: "sideboard-oak" },
  { name: "Side Table — Oak", price: "$420", priceNum: 420, image: productSideTableOak, slug: "side-table-oak" },
  { name: "Dining Table — Walnut", price: "$1,240", priceNum: 1240, image: productDiningTableWalnut, slug: "dining-table-walnut" },
  { name: "Wall Mirror — Gold", price: "$340", priceNum: 340, image: productWallMirror, slug: "wall-mirror-gold" },
  { name: "Ceramic Vase Set", price: "$180", priceNum: 180, image: productCeramicVases, slug: "ceramic-vases" },
  { name: "Abstract Wall Art", price: "$520", priceNum: 520, image: productWallArt, slug: "wall-art" },
  { name: "Scented Candle Set", price: "$95", priceNum: 95, image: productCandleSet, slug: "candle-set" },
  { name: "Woven Throw Blanket", price: "$145", priceNum: 145, image: productThrowBlanket, slug: "throw-blanket" },
  { name: "Cushion Set — Terracotta", price: "$120", priceNum: 120, image: productCushionSet, slug: "cushion-set" },
  { name: "Table Lamp — Brass", price: "$280", priceNum: 280, image: productTableLamp, slug: "table-lamp" },
  { name: "Wall Bookshelf — Walnut", price: "$890", priceNum: 890, image: productBookshelf, slug: "bookshelf" },
  { name: "Storage Basket Set", price: "$165", priceNum: 165, image: productStorageBaskets, slug: "storage-baskets" },
  { name: "Plant Pot Set", price: "$135", priceNum: 135, image: productPlantPots, slug: "plant-pots" },
  { name: "Brass Decorative Tray", price: "$110", priceNum: 110, image: productBrassTray, slug: "brass-tray" },
  { name: "Geometric Floor Rug", price: "$380", priceNum: 380, image: productFloorRug, slug: "floor-rug" },
];

export default function Shop() {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.slug,
      name: product.name,
      price: product.price,
      priceNum: product.priceNum,
      image: product.image,
    });
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Layout>
      {/* Header */}
      <section className="py-16 md:py-24">
        <div className="container-nuvra">
          <h1 className="heading-page mb-8">The Complete Collection</h1>
          <p className="text-body max-w-2xl ml-auto text-right">
            Explore every piece crafted for calm, modern living and designed to feel 
            at home in any space.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="pb-24 md:pb-32">
        <div className="container-nuvra">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-serif text-xl">
              All Products <span className="text-muted-foreground">({products.length})</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <div key={product.slug} className="group">
                <div className="aspect-square overflow-hidden bg-secondary relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="absolute bottom-4 right-4 bg-foreground text-background p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                    aria-label={`Add ${product.name} to cart`}
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-4 flex justify-between items-start">
                  <div>
                    <h3 className="font-serif text-lg group-hover:text-muted-foreground transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-muted-foreground mt-1">{product.price}</p>
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors underline"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="container-nuvra text-center">
          <h2 className="heading-section mb-6">Need help choosing?</h2>
          <p className="text-body max-w-xl mx-auto mb-8">
            Our team is here to help you find the perfect pieces for your space.
          </p>
          <a href="/support" className="btn-solid">
            Contact Us
          </a>
        </div>
      </section>
    </Layout>
  );
}
