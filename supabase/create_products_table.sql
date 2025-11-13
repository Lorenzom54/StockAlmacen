-- Script completo para crear la tabla products en Supabase
-- Ejecuta este script en el SQL Editor de Supabase Dashboard

-- Eliminar la tabla si existe (opcional, solo si quieres empezar desde cero)
-- DROP TABLE IF EXISTS products CASCADE;

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  "Nombre" character varying NOT NULL,
  "Unidades" character varying NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  calidad character varying,
  ubicacion character varying
);

-- Create index for faster searches
CREATE INDEX IF NOT EXISTS idx_products_nombre ON products("Nombre");
CREATE INDEX IF NOT EXISTS idx_products_ubicacion ON products(ubicacion);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Authenticated users can view all products" ON products;
DROP POLICY IF EXISTS "Authenticated users can insert products" ON products;
DROP POLICY IF EXISTS "Authenticated users can update products" ON products;
DROP POLICY IF EXISTS "Authenticated users can delete products" ON products;
DROP POLICY IF EXISTS "Public can view all products" ON products;
DROP POLICY IF EXISTS "Public can insert products" ON products;
DROP POLICY IF EXISTS "Public can update products" ON products;
DROP POLICY IF EXISTS "Public can delete products" ON products;

-- Create policies for public access (anonymous and authenticated users)
CREATE POLICY "Public can view all products"
  ON products
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public can insert products"
  ON products
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Public can update products"
  ON products
  FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public can delete products"
  ON products
  FOR DELETE
  TO public
  USING (true);

-- Verificar que la tabla se creó correctamente
SELECT 
  table_name, 
  column_name, 
  data_type,
  is_nullable
FROM information_schema.columns 
WHERE table_name = 'products' 
ORDER BY ordinal_position;

