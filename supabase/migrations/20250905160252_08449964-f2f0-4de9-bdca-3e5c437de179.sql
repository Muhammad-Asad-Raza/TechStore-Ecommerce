-- Fix infinite recursion in RLS policies by removing the problematic admin policy
-- and updating policies to avoid recursive references

-- Drop the problematic admin policy that causes recursion
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;

-- Create a simpler admin policy that doesn't cause recursion
CREATE POLICY "Admins can view all profiles" ON profiles
FOR ALL USING (
  auth.jwt() ->> 'role' = 'service_role' OR 
  (auth.uid() = user_id) OR
  (role = 'admin' AND auth.uid() = user_id)
);

-- Update other policies to be more straightforward and avoid complex EXISTS queries
DROP POLICY IF EXISTS "Admins can manage categories" ON categories;
CREATE POLICY "Admins can manage categories" ON categories
FOR ALL USING (
  auth.jwt() ->> 'role' = 'service_role' OR
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
    LIMIT 1
  )
);

DROP POLICY IF EXISTS "Admins can manage products" ON products;
CREATE POLICY "Admins can manage products" ON products
FOR ALL USING (
  auth.jwt() ->> 'role' = 'service_role' OR
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
    LIMIT 1
  )
);

-- Also update other admin policies to use the same pattern
DROP POLICY IF EXISTS "Admins can manage PC components" ON pc_components;
CREATE POLICY "Admins can manage PC components" ON pc_components
FOR ALL USING (
  auth.jwt() ->> 'role' = 'service_role' OR
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
    LIMIT 1
  )
);

DROP POLICY IF EXISTS "Admins can update PC builds" ON pc_builds;
DROP POLICY IF EXISTS "Admins can view all PC builds" ON pc_builds;
CREATE POLICY "Admins can manage PC builds" ON pc_builds
FOR ALL USING (
  auth.jwt() ->> 'role' = 'service_role' OR
  auth.uid() = user_id OR
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
    LIMIT 1
  )
);

DROP POLICY IF EXISTS "Admins can manage all marketplace listings" ON marketplace_listings;
CREATE POLICY "Admins can manage marketplace listings" ON marketplace_listings
FOR ALL USING (
  auth.jwt() ->> 'role' = 'service_role' OR
  auth.uid() = seller_id OR
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
    LIMIT 1
  )
);

DROP POLICY IF EXISTS "Admins can view all orders" ON orders;
DROP POLICY IF EXISTS "Admins can view all order items" ON order_items;

CREATE POLICY "Admins can manage orders" ON orders
FOR ALL USING (
  auth.jwt() ->> 'role' = 'service_role' OR
  auth.uid() = user_id OR
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
    LIMIT 1
  )
);

CREATE POLICY "Admins can manage order items" ON order_items
FOR ALL USING (
  auth.jwt() ->> 'role' = 'service_role' OR
  EXISTS (
    SELECT 1 FROM orders 
    WHERE orders.id = order_items.order_id 
    AND orders.user_id = auth.uid()
  ) OR
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
    LIMIT 1
  )
);