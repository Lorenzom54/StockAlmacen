/*
  # Inventory Management System - Products Table

  ## Overview
  Creates the core products table for warehouse inventory management system.
  Supports tracking of products with name, units, quality, and location.

  ## New Tables
  - `products`
    - `id` (bigint, primary key) - Unique identifier for each product
    - `Nombre` (character varying) - Product name (required)
    - `Unidades` (character varying) - Units of measurement
    - `created_at` (timestamptz) - Record creation timestamp
    - `calidad` (character varying) - Product quality
    - `ubicacion` (character varying) - Product location

  ## Security
  - Enable Row Level Security (RLS) on products table
  - Add policy for public access (anonymous and authenticated users) to read all products
  - Add policy for public access to insert new products
  - Add policy for public access to update existing products
  - Add policy for public access to delete products

  ## Important Notes
  1. All users (authenticated and anonymous) can perform full CRUD operations
*/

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