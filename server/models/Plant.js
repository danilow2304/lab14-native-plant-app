import mongoose from 'mongoose';

const plantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    scientificName: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    sunlight: { type: String, enum: ['Full Sun', 'Part Shade', 'Full Shade'], required: true },
    soil: { type: String, enum: ['Clay', 'Sandy', 'Loam', 'Well-drained'], required: true },
    water: { type: String, enum: ['Low', 'Medium', 'High'], required: true },
    height: { type: Number, min: 1, required: true }, // inches
    bloomSeason: { type: String, enum: ['Spring', 'Summer', 'Fall', 'None'], default: 'None' },
    nativeRange: { type: String, default: '' },
    wildlifeBenefits: { type: String, default: '' },
    image: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Plant', plantSchema);
