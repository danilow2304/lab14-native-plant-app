import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Plant from './models/Plant.js';

dotenv.config();

const p = (name, scientificName, sunlight, soil, water, height, bloomSeason, description, wildlifeBenefits) => ({
  name, scientificName, sunlight, soil, water, height, bloomSeason, description, wildlifeBenefits,
  nativeRange: 'Eastern United States, including Pennsylvania',
  image: '',
});

const plants = [
  p('Purple Coneflower', 'Echinacea purpurea', 'Full Sun', 'Well-drained', 'Low', 36, 'Summer', 'Hardy perennial with large pink-purple daisy-like flowers.', 'Bees, butterflies, and goldfinches eating seed'),
  p('Black-eyed Susan', 'Rudbeckia hirta', 'Full Sun', 'Loam', 'Medium', 30, 'Summer', 'Cheerful golden flowers with dark centers; easy and fast to establish.', 'Pollinators and seed-eating birds'),
  p('Wild Bergamot', 'Monarda fistulosa', 'Full Sun', 'Loam', 'Low', 42, 'Summer', 'Lavender pom-pom flowers with a minty scent.', 'Hummingbirds, bees, and butterflies'),
  p('Butterfly Weed', 'Asclepias tuberosa', 'Full Sun', 'Sandy', 'Low', 30, 'Summer', 'Bright orange flowers and a deep taproot that tolerates drought.', 'Host plant for monarch caterpillars'),
  p('Common Milkweed', 'Asclepias syriaca', 'Full Sun', 'Clay', 'Medium', 60, 'Summer', 'Tall, spreading milkweed with fragrant pink flower clusters.', 'Monarch host plant; nectar for many insects'),
  p('New England Aster', 'Symphyotrichum novae-angliae', 'Full Sun', 'Clay', 'Medium', 60, 'Fall', 'Late-season purple blooms when many other plants have finished.', 'Late nectar for migrating monarchs and bees'),
  p('Joe-Pye Weed', 'Eutrochium purpureum', 'Part Shade', 'Loam', 'High', 72, 'Summer', 'Tall plant with large mauve flower heads, loves moist spots.', 'Swallowtails, bees, and other pollinators'),
  p('Cardinal Flower', 'Lobelia cardinalis', 'Part Shade', 'Clay', 'High', 36, 'Summer', 'Brilliant red spikes that thrive near streams and rain gardens.', 'Hummingbirds'),
  p('Virginia Bluebells', 'Mertensia virginica', 'Part Shade', 'Loam', 'Medium', 18, 'Spring', 'Spring ephemeral with nodding blue bell-shaped flowers.', 'Early bees and bumblebees'),
  p('Foamflower', 'Tiarella cordifolia', 'Full Shade', 'Loam', 'Medium', 10, 'Spring', 'Groundcover with frothy white flower spikes in deep shade.', 'Small native bees and flies'),
  p('Wild Columbine', 'Aquilegia canadensis', 'Part Shade', 'Well-drained', 'Low', 24, 'Spring', 'Red and yellow nodding flowers; thrives in rocky soil.', 'Hummingbirds and long-tongued bees'),
  p('Golden Alexanders', 'Zizia aurea', 'Part Shade', 'Clay', 'Medium', 30, 'Spring', 'Yellow umbels in spring that tolerate a range of soils.', 'Host plant for black swallowtail; native bees'),
  p('Blue Wild Indigo', 'Baptisia australis', 'Full Sun', 'Well-drained', 'Low', 48, 'Spring', 'Shrub-like perennial with indigo-blue flower spikes.', 'Bumblebees; host for several butterflies'),
  p('Little Bluestem', 'Schizachyrium scoparium', 'Full Sun', 'Sandy', 'Low', 36, 'None', 'Clumping native grass with blue-green summer and copper fall color.', 'Seeds and winter cover for birds'),
  p('Switchgrass', 'Panicum virgatum', 'Full Sun', 'Clay', 'Medium', 72, 'None', 'Tall, upright prairie grass that tolerates wet or dry sites.', 'Nesting cover and seeds for birds'),
  p('Mountain Mint', 'Pycnanthemum muticum', 'Part Shade', 'Loam', 'Medium', 30, 'Summer', 'Silver-topped aromatic plant that attracts huge numbers of insects.', 'Exceptional for pollinators and beneficial wasps'),
];

await mongoose.connect(process.env.MONGO_URI);
await Plant.deleteMany({});
await Plant.insertMany(plants);
console.log(`Seeded ${plants.length} plants`);
await mongoose.disconnect();
