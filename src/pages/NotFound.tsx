import { Link, useLocation } from "react-router-dom";
import "@/css/NotFound.css";

export default function NotFound() {
  const location = useLocation();

  return (
    <div className="notfound-container">
      <h1 className="notfound-title">Страница не найдена</h1>
      <p className="notfound-text">
        По адресу <code>{location.pathname}</code> ничего не найдено.
      </p>
      <p className="notfound-text">
        Проверьте URL или вернитесь на{" "}
        <Link to="/" className="notfound-link">
          главную
        </Link>.
      </p>
    </div>
  );
}
