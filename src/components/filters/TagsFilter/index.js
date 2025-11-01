import { allTags } from '../../../utils/productsData';

export default function TagsFilter({ selectedTags, onTagToggle }) {
  return (
    <div className="tags-filter">
      <h3>Etiquetas</h3>
      <div className="tags-container">
        {allTags.map(tag => (
          <label key={tag} className="tag-checkbox">
            <input
              type="checkbox"
              checked={selectedTags.includes(tag)}
              onChange={() => onTagToggle(tag)}
            />
            <span>{tag}</span>
          </label>
        ))}
      </div>
    </div>
  );
}