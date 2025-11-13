import { useState, useEffect } from 'react';
import { Plus, Package } from 'lucide-react';
import { supabase } from './lib/supabase';
import { Dashboard } from './components/Dashboard';
import { SearchFilter } from './components/SearchFilter';
import { ProductList } from './components/ProductList';
import { ProductForm } from './components/ProductForm';
import { DeleteConfirmation } from './components/DeleteConfirmation';
import type { Product, ProductFormData, DashboardStats, FilterState } from './types';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
  });
  const [filter, setFilter] = useState<FilterState>({
    type: 'all',
    search: '',
  });
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();

    // Configurar suscripción a cambios en tiempo real
    const channel = supabase
      .channel('materiales-changes')
      .on(
        'postgres_changes',
        {
          event: '*', // Escuchar todos los eventos (INSERT, UPDATE, DELETE)
          schema: 'public',
          table: 'Materiales',
        },
        (payload) => {
          console.log('Cambio detectado en Materiales:', payload);
          
          // Recargar los productos cuando haya cualquier cambio
          fetchProducts();
        }
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          console.log('Suscripción a cambios en tiempo real activada');
        } else if (status === 'CHANNEL_ERROR') {
          console.error('Error en la suscripción a cambios en tiempo real');
        }
      });

    // Limpiar suscripción al desmontar el componente
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    applyFilters();
  }, [products, filter]);

  useEffect(() => {
    calculateStats();
  }, [products]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error } = await supabase
        .from('Materiales')
        .select('*')
        .order('Nombre', { ascending: true });

      if (error) {
        console.error('Supabase error details:', error);
        throw error;
      }
      setProducts(data || []);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al cargar productos';
      setError(errorMessage);
      console.error('Error fetching products:', err);

      // Si es un error 404, sugerir verificar la tabla y las políticas
      if (err instanceof Error && errorMessage.includes('404')) {
        console.error('Error 404: Verifica que la tabla "Materiales" existe y que las políticas RLS permiten acceso público.');
      }
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = () => {
    const totalProducts = products.length;
    setStats({ totalProducts });
  };

  const applyFilters = () => {
    let filtered = [...products];

    if (filter.search) {
      const searchLower = filter.search.toLowerCase();
      filtered = filtered.filter((p) =>
        p.Nombre.toLowerCase().includes(searchLower) ||
        (p.ubicacion && p.ubicacion.toLowerCase().includes(searchLower)) ||
        (p.calidad && p.calidad.toLowerCase().includes(searchLower))
      );
    }

    setFilteredProducts(filtered);
  };

  const handleCreateProduct = async (formData: ProductFormData) => {
    try {
      const insertData = {
        Nombre: formData.Nombre,
        Unidades: formData.Unidades,
        calidad: formData.calidad ?? null,
        ubicacion: formData.ubicacion ?? null,
      };

      const { error } = await (supabase
        .from('Materiales') as any)
        .insert([insertData]);

      if (error) throw error;

      // No necesitamos fetchProducts() aquí porque Realtime lo actualizará automáticamente
      // Pero lo mantenemos como fallback para consistencia inmediata
      await fetchProducts();
      setShowForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear producto');
      console.error('Error creating product:', err);
    }
  };

  const handleUpdateProduct = async (formData: ProductFormData) => {
    if (!editingProduct) return;

    try {
      const updateData = {
        Nombre: formData.Nombre,
        Unidades: formData.Unidades,
        calidad: formData.calidad ?? null,
        ubicacion: formData.ubicacion ?? null,
      };

      const { error } = await (supabase
        .from('Materiales') as any)
        .update(updateData)
        .eq('id', editingProduct.id);

      if (error) throw error;

      // No necesitamos fetchProducts() aquí porque Realtime lo actualizará automáticamente
      // Pero lo mantenemos como fallback para consistencia inmediata
      await fetchProducts();
      setEditingProduct(null);
      setShowForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar producto');
      console.error('Error updating product:', err);
    }
  };

  const handleDeleteProduct = async () => {
    if (!deleteProduct) return;

    try {
      const { error } = await supabase
        .from('Materiales')
        .delete()
        .eq('id', deleteProduct.id);

      if (error) throw error;

      await fetchProducts();
      setDeleteProduct(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar producto');
      console.error('Error deleting product:', err);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    const product = products.find((p) => p.id === id);
    if (product) {
      setDeleteProduct(product);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Package className="w-10 h-10 text-blue-600 mr-3" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Inventario Almacen
                </h1>
                <p className="text-gray-600 mt-1">Gestión de almacén y stock</p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-medium"
            >
              <Plus className="w-5 h-5 mr-2" />
              Nuevo Producto
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        <Dashboard stats={stats} />

        <SearchFilter
          filter={filter}
          onFilterChange={setFilter}
        />

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-500 mt-4">Cargando productos...</p>
          </div>
        ) : (
          <ProductList
            products={filteredProducts}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}

        {showForm && (
          <ProductForm
            product={editingProduct}
            onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct}
            onClose={handleCloseForm}
          />
        )}

        {deleteProduct && (
          <DeleteConfirmation
            productName={deleteProduct.Nombre}
            onConfirm={handleDeleteProduct}
            onCancel={() => setDeleteProduct(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
