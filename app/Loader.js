export default function Loader() {
  return (
    <div className="loader" role="status">
      <span className="loader-ring" aria-hidden="true" />
      <span className="loader-text">Loading</span>
    </div>
  );
}