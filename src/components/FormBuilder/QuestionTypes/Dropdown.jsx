export default function Dropdown({ options = ["Option 1", "Option 2"] }) {
    return (
      <select disabled className="border p-2 w-full bg-gray-100 cursor-not-allowed">
        <option value="">-- Select --</option>
        {options.map((opt, index) => (
          <option key={index} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    );
  }
  