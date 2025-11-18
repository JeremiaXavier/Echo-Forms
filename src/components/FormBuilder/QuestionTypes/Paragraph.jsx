export default function Paragraph() {
  return (
    <textarea
      disabled
      placeholder="Paragraph text"
      className="border p-2 w-full bg-gray-100 cursor-not-allowed"
      rows={4}
    />
  );
}
