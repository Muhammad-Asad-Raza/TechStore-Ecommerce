-- Fix the policies without conflicts
-- Drop all existing marketplace policies first

DROP POLICY IF EXISTS "Users can create marketplace listings" ON marketplace_listings;
DROP POLICY IF EXISTS "Users can update their own marketplace listings" ON marketplace_listings;
DROP POLICY IF EXISTS "Users can view their own marketplace listings" ON marketplace_listings;

-- Then recreate the policies cleanly
CREATE POLICY "Public can view approved marketplace listings" ON marketplace_listings
FOR SELECT USING (status = 'approved');

CREATE POLICY "Users can manage their marketplace listings" ON marketplace_listings
FOR ALL TO authenticated USING (auth.uid() = seller_id);

CREATE POLICY "Admins can manage all marketplace listings" ON marketplace_listings
FOR ALL TO authenticated USING (
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
    LIMIT 1
  )
);