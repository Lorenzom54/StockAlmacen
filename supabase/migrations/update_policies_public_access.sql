-- Update RLS policies to allow public access
-- Run this script in Supabase SQL Editor if you're getting 404 errors

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Authenticated users can view all products" ON products;
DROP POLICY IF EXISTS "Authenticated users can insert products" ON products;
DROP POLICY IF EXISTS "Authenticated users can update products" ON products;
DROP POLICY IF EXISTS "Authenticated users can delete products" ON products;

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

