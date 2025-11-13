import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Product, ProductFormData } from '../types';

interface ProductFormProps {
  product?: Product | null;
  onSubmit: (data: ProductFormData) => void;
  onClose: () => void;
}

export function ProductForm({ product, onSubmit, onClose }: ProductFormProps) {
  const [formData, setFormData] = useState<ProductFormData>({
    Nombre: '',
    Unidades: '',
    calidad: null,
    ubicacion: null,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ProductFormData, string>>>({});

  useEffect(() => {
    if (product) {
      setFormData({
        Nombre: product.Nombre,
        Unidades: product.Unidades,
        calidad: product.calidad,
        ubicacion: product.ubicacion,
      });
    }
  }, [product]);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ProductFormData, string>> = {};

    if (!formData.Nombre.trim()) {
      newErrors.Nombre = 'El nombre es requerido';
    }

    if (!formData.Unidades || formData.Unidades.trim() === '') {
      newErrors.Unidades = 'Las unidades son requeridas';
    } else {
      const unidadesNum = parseFloat(formData.Unidades);
      if (isNaN(unidadesNum) || unidadesNum < 0) {
        newErrors.Unidades = 'Las unidades deben ser un número válido mayor o igual a 0';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleChange = (field: keyof ProductFormData, value: string | null) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleUnidadesChange = (value: string) => {
    // Permitir solo números y punto decimal
    const numericValue = value.replace(/[^0-9.]/g, '');
    handleChange('Unidades', numericValue);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            {product ? 'Editar Producto' : 'Nuevo Producto'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label htmlFor="Nombre" className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del Producto *
              </label>
              <input
                id="Nombre"
                type="text"
                value={formData.Nombre}
                onChange={(e) => handleChange('Nombre', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
                  errors.Nombre
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                }`}
                placeholder="Ej: Tornillo hexagonal M8"
              />
              {errors.Nombre && <p className="mt-1 text-sm text-red-600">{errors.Nombre}</p>}
            </div>

            <div>
              <label htmlFor="Unidades" className="block text-sm font-medium text-gray-700 mb-2">
                Unidades *
              </label>
              <input
                id="Unidades"
                type="text"
                inputMode="decimal"
                value={formData.Unidades}
                onChange={(e) => handleUnidadesChange(e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 ${
                  errors.Unidades
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                }`}
                placeholder="Ej: 100, 50.5, 25"
              />
              {errors.Unidades && <p className="mt-1 text-sm text-red-600">{errors.Unidades}</p>}
            </div>

            <div>
              <label htmlFor="calidad" className="block text-sm font-medium text-gray-700 mb-2">
                Calidad
              </label>
              <input
                id="calidad"
                type="text"
                value={formData.calidad || ''}
                onChange={(e) => handleChange('calidad', e.target.value || null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ej: Alta, Media, Baja, Excelente..."
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="ubicacion" className="block text-sm font-medium text-gray-700 mb-2">
                Ubicación
              </label>
              <select
                id="ubicacion"
                value={formData.ubicacion || ''}
                onChange={(e) => handleChange('ubicacion', e.target.value || null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Seleccionar ubicación</option>
                <option value="Campa">Campa</option>
                <option value="Taller">Taller</option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              {product ? 'Guardar Cambios' : 'Crear Producto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
