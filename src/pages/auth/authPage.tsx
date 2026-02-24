import { useState } from "react";
import loginbg from "../../assets/images/login-bg-clear.png";
import "../styles/auth.css";
import "../styles/login.css";

import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import WelcomeOverlay from "../../components/layout/WelcomeOverlay";

import { useNavigate } from "react-router-dom";
import { login, register } from "../../Auth/auth.service";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  const navigate = useNavigate();

  const [loginValue, setLoginValue] = useState({
    email: "",
    password: "",
  });

  const [registerValue, setRegisterValue] = useState({
    email: "",
    password: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        await login(loginValue.email, loginValue.password);
      } else {
        await register(registerValue.email, registerValue.password);
      }

      // 1️⃣ tampilkan overlay dulu
      setShowOverlay(true);

      // 2️⃣ beri waktu overlay + render halaman protected
      setTimeout(() => {
        navigate("/");
      }, 2000); // 0.5s slide + 1.5s stay
    } catch (err: unknown) {
      if (err instanceof Error) {
        alert(err.message);
      } else {
        alert("An unknown error occurred");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* 🔥 OVERLAY DI SINI */}
      <WelcomeOverlay visible={showOverlay} />

      <div className="login">
        <div className="login-form">
          <h2>
            {isLogin ? (
              <>
                Hello!
                <br />
                Welcome back.
              </>
            ) : (
              <>
                Hi! Welcome
                <br />
                to QuickNotes!
              </>
            )}
          </h2>

          <form onSubmit={handleSubmit}>
            {isLogin ? (
              <LoginForm
                value={loginValue}
                onChange={setLoginValue}
                loading={loading}
              />
            ) : (
              <RegisterForm
                value={registerValue}
                onChange={setRegisterValue}
                loading={loading}
              />
            )}

            <span className="login-register">
              {isLogin
                ? "Don't have an account? "
                : "Already have an account? "}
              <span onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? " Register" : " Login"}
              </span>
            </span>
          </form>
        </div>

        <div className="login-content">
          <div className="login-title">
            <span>QuickNotes</span>
            <span>take a note, quick!</span>
          </div>
          <img src={loginbg} alt="login-bg" />
        </div>
      </div>
    </>
  );
};

export default AuthPage;
