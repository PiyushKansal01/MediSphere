export function Field({ label, type = 'text', placeholder }) {
  const id = label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} className="form-control" required placeholder={placeholder} />
    </div>
  );
}

export function Select({ label, name, options }) {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <select id={name} name={name} className="form-control">
        {options.map(option => (
          <option
            key={option}
            value={option === 'Any Available Specialist' ? 'Any Available' : option}
          >
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
