-- Script para configurar las políticas RLS en la tabla Materiales
-- Ejecuta este script en el SQL Editor de Supabase Dashboard

-- Verificar que la tabla existe
SELECT 
  table_name, 
  column_name, 
  data_type,
  is_nullable
FROM information_schema.columns 
WHERE table_name = 'Materiales' 
ORDER BY ordinal_position;

-- Habilitar Row Level Security si no está habilitado
ALTER TABLE "Materiales" ENABLE ROW LEVEL SECURITY;

-- Eliminar políticas existentes si las hay
DROP POLICY IF EXISTS "Authenticated users can view all Materiales" ON "Materiales";
DROP POLICY IF EXISTS "Authenticated users can insert Materiales" ON "Materiales";
DROP POLICY IF EXISTS "Authenticated users can update Materiales" ON "Materiales";
DROP POLICY IF EXISTS "Authenticated users can delete Materiales" ON "Materiales";
DROP POLICY IF EXISTS "Public can view all Materiales" ON "Materiales";
DROP POLICY IF EXISTS "Public can insert Materiales" ON "Materiales";
DROP POLICY IF EXISTS "Public can update Materiales" ON "Materiales";
DROP POLICY IF EXISTS "Public can delete Materiales" ON "Materiales";

-- Crear políticas para acceso público (usuarios anónimos y autenticados)
CREATE POLICY "Public can view all Materiales"
  ON "Materiales"
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public can insert Materiales"
  ON "Materiales"
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Public can update Materiales"
  ON "Materiales"
  FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public can delete Materiales"
  ON "Materiales"
  FOR DELETE
  TO public
  USING (true);

-- Verificar las políticas creadas
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd
FROM pg_policies 
WHERE tablename = 'Materiales';

