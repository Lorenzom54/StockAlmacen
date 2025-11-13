import { AlertTriangle, X } from 'lucide-react';
import type { Product } from '../types';

interface LowStockAlertProps {
  products: Product[];
  onClose: () => void;
}

export function LowStockAlert({ products, onClose }: LowStockAlertProps) {
  if (products.length === 0) return null;

  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
      <div className="flex items-start">
        <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-red-800 mb-2">
            Alerta de Stock Bajo ({products.length} producto{products.length !== 1 ? 's' : ''})
          </h3>
          <ul className="space-y-1">
            {products.map((product) => (
              <li key={product.id} className="text-sm text-red-700">
                <span className="font-medium">{product.name}</span>
                {' - '}
                <span className="text-red-600 font-semibold">{product.quantity}</span>
                {' '}
                {product.unit} (mínimo: {product.min_stock})
              </li>
            ))}
          </ul>
        </div>
        <button
          onClick={onClose}
          className="text-red-400 hover:text-red-600 transition-colors ml-3"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
