export default function MultipleChoice({ options = ["Option 1", "Option 2"] }) {
  return (
    <div className="space-y-2">
      {options.map((opt, index) => (
        <label key={index} className="block">
          <input type="radio" disabled className="mr-2" />
          {opt}
        </label>
      ))}
    </div>
  );
}
