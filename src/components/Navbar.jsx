import { useNavigate } from "react-router-dom";
import { signOut, deleteUser } from "firebase/auth";
import { auth } from "../auth/firebase";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem("uid");
      navigate("/");
    } catch (error) {
      console.error("Ошибка выхода:", error);
      alert("Ошибка выхода: " + error.message);
    }
  };

  const deleteAccount = async () => {
    const confirmed = window.confirm(
      "Вы уверены? Это удалит ваш аккаунт безвозвратно!"
    );

    if (!confirmed) return;

    try {
      const user = auth.currentUser;

      if (!user) {
        alert("Пользователь не найден");
        return;
      }

      await deleteUser(user);

      localStorage.removeItem("uid");
      alert("Аккаунт успешно удалён");
      navigate("/");

    } catch (error) {
      console.error("Ошибка удаления:", error);

      if (error.code === "auth/requires-recent-login") {
        alert("Для удаления аккаунта нужно заново войти в систему");
        await signOut(auth);
        localStorage.removeItem("uid");
        navigate("/");
      } else {
        alert("Ошибка удаления аккаунта: " + error.message);
      }
    }
  };

  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container-fluid">
        <button
          className="btn btn-success me-2"
          onClick={() => navigate("/home")}
        >
          EDUPORTAL 🎓
        </button>

        <div>
          <button
            className="btn btn-success me-2"
            onClick={() => navigate("/tests")}
          >
            Тесты
          </button>

          <button
            className="btn btn-secondary me-2"
            onClick={logout}
          >
            Выйти
          </button>

          <button
            className="btn btn-danger"
            onClick={deleteAccount}
          >
            Удалить аккаунт
          </button>
        </div>
      </div>
    </nav>
  );
}
