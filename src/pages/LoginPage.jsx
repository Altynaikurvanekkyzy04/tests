import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, googleProvider } from "../auth/firebase";
import {
    signInWithPopup,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    fetchSignInMethodsForEmail
} from "firebase/auth";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();

    const handleAuth = (user) => {
        localStorage.setItem("uid", user.uid);
        navigate("/home");
    };

    const googleLogin = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            handleAuth(result.user);
        } catch (err) {
            console.error("Google login error:", err);
            alert("Ошибка входа через Google: " + err.message);
        }
    };

const emailLogin = async () => {
  if (!email || !password) {
    alert("Введите email и пароль!");
    return;
  }

  try {
    const methods = await fetchSignInMethodsForEmail(auth, email);

    if (methods.length === 0) {
      alert("Пользователь не найден. Зарегистрируйтесь.");
      setIsLogin(false);
      return;
    }

    if (methods.includes("google.com")) {
      alert("Этот email зарегистрирован через Google. Войдите через Google.");
      return;
    }

    const result = await signInWithEmailAndPassword(auth, email, password);
    handleAuth(result.user);

  } catch (err) {
    console.error("Login error:", err.code);

    if (
      err.code === "auth/invalid-credential" ||
      err.code === "auth/wrong-password"
    ) {
      alert("Неверный email или пароль!");
    } else {
      alert("Ошибка входа: " + err.message);
    }
  }
};


    const emailRegister = async () => {
        if (!email || !password) {
            alert("Введите email и пароль!");
            return;
        }

        if (password.length < 6) {
            alert("Пароль должен быть минимум 6 символов!");
            return;
        }

        try {
            const methods = await fetchSignInMethodsForEmail(auth, email);

            if (methods.includes("google.com")) {
                alert("Этот email зарегистрирован через Google. Войдите через Google.");
                return;
            }

            if (methods.includes("password")) {
                alert("Этот email уже зарегистрирован. Войдите.");
                setIsLogin(true);
                return;
            }

            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            handleAuth(userCredential.user);

        } catch (err) {
            console.error("Registration error:", err.code);

            if (err.code === "auth/email-already-in-use") {
                alert("Email уже используется. Войдите.");
                setIsLogin(true);
            } else if (err.code === "auth/weak-password") {
                alert("Слабый пароль (минимум 6 символов).");
            } else if (err.code === "auth/invalid-email") {
                alert("Неверный формат email!");
            } else {
                alert("Ошибка регистрации: " + err.message);
            }
        }
    };

    const handleSubmit = () => {
        isLogin ? emailLogin() : emailRegister();
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") handleSubmit();
    };

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div className="card p-4 shadow" style={{ width: 400 }}>
                <h4 className="text-center mb-3">
                    {isLogin ? "Вход" : "Регистрация"}
                </h4>

                <input
                    type="email"
                    className="form-control mb-2"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value.trim())}
                    onKeyPress={handleKeyPress}
                />

                <input
                    type="password"
                    className="form-control mb-3"
                    placeholder="Пароль (минимум 6 символов)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyPress={handleKeyPress}
                />

                <button className="btn btn-primary w-100 mb-2" onClick={handleSubmit}>
                    {isLogin ? "Войти" : "Зарегистрироваться"}
                </button>

                <button
                    className="btn btn-link w-100 mb-3 text-decoration-none"
                    onClick={() => setIsLogin(!isLogin)}
                >
                    {isLogin
                        ? "Нет аккаунта? Зарегистрируйтесь"
                        : "Уже есть аккаунт? Войдите"}
                </button>

                <div className="text-center mb-2">
                    <small className="text-muted">или</small>
                </div>

                <button className="btn btn-outline-dark w-100" onClick={googleLogin}>
                    🔍 Войти через Google
                </button>
            </div>
        </div>
    );
}
