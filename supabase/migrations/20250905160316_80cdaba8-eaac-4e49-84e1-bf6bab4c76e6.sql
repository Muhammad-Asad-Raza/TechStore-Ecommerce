-- Ensure public viewing works for unauthenticated users
-- by making the public policies more permissive and clear

-- Update categories policies to prioritize public access
DROP POLICY IF EXISTS "Anyone can view active categories" ON categories;
DROP POLICY IF EXISTS "Admins can manage categories" ON categories;

-- Create clear, non-conflicting policies for categories
CREATE POLICY "Public can view active categories" ON categories
FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage categories" ON categories
FOR ALL TO authenticated USING (
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
    LIMIT 1
  )
);

-- Update products policies similarly
DROP POLICY IF EXISTS "Anyone can view active products" ON products;
DROP POLICY IF EXISTS "Admins can manage products" ON products;

-- Create clear, non-conflicting policies for products  
CREATE POLICY "Public can view active products" ON products
FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage products" ON products
FOR ALL TO authenticated USING (
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
    LIMIT 1
  )
);

-- Update PC components policies
DROP POLICY IF EXISTS "Anyone can view active PC components" ON pc_components;
DROP POLICY IF EXISTS "Admins can manage PC components" ON pc_components;

CREATE POLICY "Public can view active PC components" ON pc_components
FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage PC components" ON pc_components
FOR ALL TO authenticated USING (
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
    LIMIT 1
  )
);

-- Update marketplace policies for public viewing
DROP POLICY IF EXISTS "Anyone can view approved marketplace listings" ON marketplace_listings;
DROP POLICY IF EXISTS "Admins can manage marketplace listings" ON marketplace_listings;

CREATE POLICY "Public can view approved marketplace listings" ON marketplace_listings
FOR SELECT USING (status = 'approved');

CREATE POLICY "Users can manage their marketplace listings" ON marketplace_listings
FOR ALL TO authenticated USING (auth.uid() = seller_id);

CREATE POLICY "Users can create marketplace listings" ON marketplace_listings
FOR INSERT TO authenticated WITH CHECK (auth.uid() = seller_id);

CREATE POLICY "Admins can manage all marketplace listings" ON marketplace_listings
FOR ALL TO authenticated USING (
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
    LIMIT 1
  )
);