import React, { useState } from 'react';
import type { Product } from '../types';
import { formatCurrency } from '../utils/format';

interface MinimalProductCardProps {
  product: Product;
  onOpenModal: (product: Product) => void;
}

export const MinimalProductCard: React.FC<MinimalProductCardProps> = ({
  product,
  onOpenModal,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      onClick={() => onOpenModal(product)}
      className="group flex w-[235px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#E61E43]/50 hover:shadow-xl hover:shadow-[#0B1E3D]/10 sm:w-[255px]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-50">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#0B1E3D] p-4 text-center text-white">
            <span className="font-display text-sm font-bold">{product.name}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <h3 className="font-display text-base font-bold leading-snug text-[#0B1E3D] line-clamp-2 transition-colors group-hover:text-[#E61E43]">
          {product.name}
        </h3>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-display text-lg font-extrabold text-[#E61E43]">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs font-medium text-slate-400 line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
