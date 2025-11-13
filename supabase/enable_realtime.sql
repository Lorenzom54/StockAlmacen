-- Script para habilitar Realtime en la tabla Materiales
-- Ejecuta este script en el SQL Editor de Supabase Dashboard

-- Habilitar Realtime para la tabla Materiales
ALTER PUBLICATION supabase_realtime ADD TABLE "Materiales";

-- Verificar que Realtime está habilitado
SELECT 
  schemaname,
  tablename
FROM pg_publication_tables 
WHERE pubname = 'supabase_realtime' 
  AND tablename = 'Materiales';

