import { useParams, Link } from 'react-router-dom';
import { CATALOG_PRODUCTS } from '../constants';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

export default function ProductDetail() {
  const { id } = useParams();
  const product = CATALOG_PRODUCTS.find((p) => p.id === id);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-20 text-center bg-surface">
        <h1 className="text-4xl font-headline font-light mb-8">Not Found</h1>
        <Link to="/catalog" className="text-primary font-label uppercase text-xs tracking-[0.2em] border-b border-primary pb-1">Back to Catalog</Link>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen">
      <div className="max-w-[1600px] mx-auto px-12 md:px-24 py-16">
        <Link to="/catalog" className="inline-flex items-center gap-3 text-on-surface-variant font-label uppercase text-xs tracking-[0.2em] mb-12 hover:text-primary transition-colors">
          <ArrowLeft size={12} /> Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          {/* Image Pane */}
          <div className="lg:col-span-7">
            <div className="aspect-[4/5] bg-surface-container-low overflow-hidden mb-12">
              <img src={product.image} className="w-full h-full object-cover grayscale-[10%]" alt={product.name} />
            </div>
            <div className="grid grid-cols-2 gap-12">
              <div className="aspect-square bg-surface-container-low overflow-hidden">
                <div className="w-full h-full bg-surface-container flex items-center justify-center text-outline-variant font-headline italic">Detail View</div>
              </div>
              <div className="aspect-square bg-surface-container-low overflow-hidden">
                 <div className="w-full h-full bg-surface-container flex items-center justify-center text-outline-variant font-headline italic">Texture View</div>
              </div>
            </div>
          </div>

          {/* Info Pane */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="pb-12 border-b border-outline-variant">
              <div className="text-xs uppercase tracking-[0.3em] text-secondary font-bold mb-4">
                {product.category} — MKLUXE
              </div>
              <h1 className="text-4xl md:text-6xl font-headline font-light text-primary leading-[1.1] mb-6">{product.name}</h1>
              <p className="text-xl font-label text-primary">R {product.price.toFixed(2)}</p>
            </div>

            <div className="py-12 space-y-8">
              <p className="text-on-surface-variant font-body text-base leading-relaxed">
                Elevated beauty for the modern standard. This high-performance formula is meticulously crafted to harmonize with your natural radiance, delivering pure, potent results through botanical science.
              </p>

              <div className="flex flex-col gap-4">
                <div className="flex border border-outline-variant h-16 items-center">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-16 h-full flex items-center justify-center hover:bg-surface-container transition-colors">-</button>
                  <span className="flex-1 text-center text-xs font-label uppercase tracking-widest">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="w-16 h-full flex items-center justify-center hover:bg-surface-container transition-colors">+</button>
                </div>
                <button className="h-16 bg-primary text-white text-xs uppercase tracking-[0.3em] font-label font-bold hover:bg-primary-container transition-all">
                  Add to Cart
                </button>
              </div>
            </div>

            <div className="pt-12 border-t border-outline-variant grid grid-cols-2 gap-12">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.2em] text-secondary font-bold">Standard</span>
                <p className="text-xs font-body text-on-surface-variant">48H Hydration</p>
              </div>
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.2em] text-secondary font-bold">Origin</span>
                <p className="text-xs font-body text-on-surface-variant">Made in South Africa</p>
              </div>
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.2em] text-secondary font-bold">Shipping</span>
                <p className="text-xs font-body text-on-surface-variant">Global Delivery</p>
              </div>
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.2em] text-secondary font-bold">Volume</span>
                <p className="text-xs font-body text-on-surface-variant">30ml / 1.0 fl oz</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
