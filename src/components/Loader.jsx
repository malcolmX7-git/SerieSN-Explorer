export default function Loader({ message = 'Chargement...' }) {
  return (
    <div className="loader-wrapper">
      <div className="loader-ring">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
      <p className="loader-text">{message}</p>
    </div>
  )
}
