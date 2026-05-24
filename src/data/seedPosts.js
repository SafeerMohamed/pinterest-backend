/**
 * Curated seed posts — Picsum /id/ URLs (stable, always load in browsers).
 */
let _picId = 10;
const img = (height = 400) => {
  const id = _picId++;
  const h = Math.max(400, Math.round(height * 1.2));
  return `https://picsum.photos/id/${id}/800/${h}`;
};

export const SEED_POSTS = [
  { category: 'photography', title: 'Golden hour portrait', description: 'Soft natural light portrait session.', image: img(420), imageHeight: 420, tags: ['portrait', 'golden-hour', 'photography'] },
  { category: 'photography', title: 'Urban street frame', description: 'Candid city photography at dusk.', image: img(360), imageHeight: 360, tags: ['street', 'urban', 'candid'] },
  { category: 'photography', title: 'Mountain vista', description: 'Landscape photography in the Alps.', image: img(480), imageHeight: 480, tags: ['landscape', 'mountains', 'travel'] },
  { category: 'photography', title: 'Macro bloom', description: 'Close-up floral details.', image: img(340), imageHeight: 340, tags: ['macro', 'flowers', 'nature'] },
  { category: 'fashion', title: 'Editorial runway look', description: 'High fashion editorial styling.', image: img(450), imageHeight: 450, tags: ['runway', 'editorial', 'style'] },
  { category: 'fashion', title: 'Minimal streetwear', description: 'Clean urban outfit inspiration.', image: img(380), imageHeight: 380, tags: ['streetwear', 'minimal', 'outfit'] },
  { category: 'fashion', title: 'Luxury accessories', description: 'Detail-focused fashion still life.', image: img(320), imageHeight: 320, tags: ['luxury', 'accessories'] },
  { category: 'travel', title: 'Coastal escape', description: 'Iconic island coastline.', image: img(400), imageHeight: 400, tags: ['coast', 'islands', 'summer'] },
  { category: 'travel', title: 'City nights', description: 'Neon-lit urban streets.', image: img(440), imageHeight: 440, tags: ['city', 'neon', 'night'] },
  { category: 'travel', title: 'Desert road trip', description: 'Highway through the desert.', image: img(360), imageHeight: 360, tags: ['roadtrip', 'desert', 'adventure'] },
  { category: 'nature', title: 'Forest mist', description: 'Morning fog in the forest.', image: img(460), imageHeight: 460, tags: ['forest', 'mist', 'green'] },
  { category: 'nature', title: 'Ocean cliffs', description: 'Dramatic coastal scenery.', image: img(400), imageHeight: 400, tags: ['ocean', 'cliffs', 'coast'] },
  { category: 'nature', title: 'Wild horizon', description: 'Open landscape at dawn.', image: img(420), imageHeight: 420, tags: ['landscape', 'dawn', 'sky'] },
  { category: 'architecture', title: 'Modern geometry', description: 'Concrete forms and angles.', image: img(380), imageHeight: 380, tags: ['modern', 'concrete', 'urban'] },
  { category: 'architecture', title: 'Glass tower', description: 'Reflective skyscraper downtown.', image: img(450), imageHeight: 450, tags: ['skyscraper', 'glass', 'city'] },
  { category: 'architecture', title: 'Historic facade', description: 'Classic European architecture.', image: img(500), imageHeight: 500, tags: ['historic', 'facade', 'europe'] },
  { category: 'food', title: 'Artisan brunch', description: 'Colorful breakfast plate.', image: img(340), imageHeight: 340, tags: ['brunch', 'healthy', 'food'] },
  { category: 'food', title: 'Fresh cuisine', description: 'Homemade chef-inspired dish.', image: img(360), imageHeight: 360, tags: ['food', 'homemade', 'plate'] },
  { category: 'food', title: 'Cafe moment', description: 'Coffee and calm aesthetics.', image: img(320), imageHeight: 320, tags: ['coffee', 'cafe', 'lifestyle'] },
  { category: 'technology', title: 'Workspace setup', description: 'Minimal productive desk.', image: img(380), imageHeight: 380, tags: ['desk', 'setup', 'tech'] },
  { category: 'technology', title: 'Digital world', description: 'Abstract technology visual.', image: img(400), imageHeight: 400, tags: ['digital', 'abstract', 'tech'] },
  { category: 'technology', title: 'Hardware detail', description: 'Close-up device aesthetics.', image: img(350), imageHeight: 350, tags: ['hardware', 'gadget', 'macro'] },
  { category: 'art', title: 'Abstract canvas', description: 'Bold color composition.', image: img(420), imageHeight: 420, tags: ['abstract', 'art', 'color'] },
  { category: 'art', title: 'Creative studio', description: 'Artist workspace inspiration.', image: img(380), imageHeight: 380, tags: ['studio', 'creative', 'art'] },
  { category: 'anime', title: 'Neon vibes', description: 'Vibrant night city mood.', image: img(440), imageHeight: 440, tags: ['neon', 'vibrant', 'night'] },
  { category: 'anime', title: 'Color burst', description: 'Bold illustrative palette.', image: img(400), imageHeight: 400, tags: ['color', 'illustration', 'bold'] },
  { category: 'minimal-design', title: 'Clean poster', description: 'Swiss-style minimal design.', image: img(360), imageHeight: 360, tags: ['minimal', 'poster', 'design'] },
  { category: 'minimal-design', title: 'Simple shapes', description: 'Geometric composition.', image: img(340), imageHeight: 340, tags: ['geometry', 'minimal', 'clean'] },
  { category: 'interior-design', title: 'Living space', description: 'Warm Scandinavian interior.', image: img(400), imageHeight: 400, tags: ['interior', 'home', 'scandinavian'] },
  { category: 'interior-design', title: 'Modern kitchen', description: 'Clean kitchen styling.', image: img(380), imageHeight: 380, tags: ['kitchen', 'modern', 'home'] },
  { category: 'cars', title: 'Sports classic', description: 'Automotive photography.', image: img(420), imageHeight: 420, tags: ['car', 'automotive', 'classic'] },
  { category: 'cars', title: 'Road machine', description: 'Performance on the highway.', image: img(400), imageHeight: 400, tags: ['car', 'road', 'speed'] },
  { category: 'fitness', title: 'Training session', description: 'Strength and focus.', image: img(380), imageHeight: 380, tags: ['fitness', 'gym', 'workout'] },
  { category: 'fitness', title: 'Outdoor run', description: 'Running at sunrise.', image: img(400), imageHeight: 400, tags: ['running', 'outdoor', 'health'] },
  { category: 'wallpapers', title: 'Gradient flow', description: 'Abstract gradient wallpaper.', image: img(500), imageHeight: 500, tags: ['gradient', 'wallpaper', 'abstract'] },
  { category: 'wallpapers', title: 'Deep space', description: 'Dark cosmic background.', image: img(480), imageHeight: 480, tags: ['dark', 'space', 'wallpaper'] },
  { category: 'wallpapers', title: 'Soft tones', description: 'Pastel wallpaper pack.', image: img(460), imageHeight: 460, tags: ['pastel', 'soft', 'wallpaper'] },
];
