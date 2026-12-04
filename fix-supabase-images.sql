-- Update all products to use .webp instead of .png
UPDATE public.products
SET 
  image_path = REPLACE(image_path, '.png', '.webp'),
  extra_images = (
    SELECT array_agg(REPLACE(elem, '.png', '.webp'))
    FROM unnest(extra_images) AS elem
  )
WHERE image_path LIKE '%.png';

-- Verify the update
SELECT slug, image_path, extra_images
FROM public.products
WHERE image_path LIKE '%.webp'
LIMIT 5;