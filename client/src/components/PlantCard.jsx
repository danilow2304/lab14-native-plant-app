import { useState } from 'react';

export default function PlantCard({ plant, isFavorite, onToggleFavorite }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = plant.image && !imgFailed;

  return (
    <article className="card">
      <div className="card-img">
        {showImage ? (
          <img src={plant.image} alt={plant.name} loading="lazy" onError={() => setImgFailed(true)} />
        ) : (
          <span role="img" aria-label="No photo available">🌿</span>
        )}
        <button
          className={`fav ${isFavorite ? 'on' : ''}`}
          onClick={() => onToggleFavorite(plant._id)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${plant.name} from favorites` : `Add ${plant.name} to favorites`}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>
      <div className="card-body">
        <h3>{plant.name}</h3>
        <p className="sci">{plant.scientificName}</p>
        <p>{plant.description}</p>
        <ul className="tags">
          <li>☀ {plant.sunlight}</li>
          <li>🪨 {plant.soil}</li>
          <li>💧 {plant.water}</li>
          <li>📏 {plant.height} in</li>
          <li>🌸 {plant.bloomSeason}</li>
        </ul>
        <p className="wild"><strong>Wildlife:</strong> {plant.wildlifeBenefits}</p>
      </div>
    </article>
  );
}
