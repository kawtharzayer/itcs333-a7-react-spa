export default function ErrorMessage({ onRetry }) {
  return (
    <div role="alert" className="error-box">
      <p>Something went wrong while getting the items.</p>
      <button type="button" onClick={onRetry}>Try again</button>
    </div>
  );
}