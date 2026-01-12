import { useState } from "react";

interface RegisterFormProps {
  value: {
    email: string;
    password: string;
  };
  onChange: (val: { email: string; password: string }) => void;
  loading: boolean;
}

export default function RegisterForm({
  value,
  onChange,
  loading,
}: RegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <div className="login-form-input">
        <img
          src="https://img.icons8.com/?size=100&id=83161&format=png&color=000000"
          alt=""
          style={{ width: "20px", height: "20px" }}
        />
        <input
          type="email"
          placeholder="Email"
          value={value.email}
          onChange={(e) => onChange({ ...value, email: e.target.value })}
          required
        />
      </div>

      <div className="login-form-input">
        <img
          src="https://img.icons8.com/?size=100&id=86132&format=png&color=000000"
          alt=""
          style={{ width: "20px", height: "20px" }}
        />
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={value.password}
          onChange={(e) => onChange({ ...value, password: e.target.value })}
          minLength={6}
          required
        />
        <img
          src={
            showPassword
              ? "https://img.icons8.com/?size=100&id=85130&format=png&color=000000"
              : "https://img.icons8.com/?size=100&id=85344&format=png&color=000000"
          }
          alt=""
          style={{ width: "15px", height: "15px", cursor: "pointer" }}
          onClick={() => setShowPassword(!showPassword)}
        />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? "Registering..." : "Register"}
      </button>
    </>
  );
}
