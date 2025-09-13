import "./LoginForm.css";
import { FormField } from "../FormField";
import { Button } from "../Button";
import { useState } from "react";
import { loginUser } from "../../api/Authorize"; 
import { queryClient } from "../../api/queryClient";

export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{email?: string; password?: string}>({});
  const [loginError, setLoginError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Валидация
    const newErrors: {email?: string; password?: string} = {};

    if (!email || email.length < 5) {
      newErrors.email = "Почта должна содержать не менее 5 символов.";
    }

    if (!password || password.length < 8) {
      newErrors.password = "Пароль должен содержать не менее 8 символов.";
    }

    setErrors(newErrors);
    setLoginError(null);
    setSuccessMessage(null);
    setLoading(true);

   
    
try {
    await loginUser({ email, password });
    // setSuccessMessage(`Добро пожаловать, ${user?.username || user?.email}!`);
    setIsAuthenticated(true);
    await queryClient.invalidateQueries(['users', 'me']);
    
} catch (err) {
  if (err instanceof Error) {
    setLoginError(`Ошибка входа: ${err.message}`);
  } else {
    setLoginError('Ошибка входа. Проверьте данные и попробуйте снова.');
  }
  
}
finally {
  setLoading(false);
}
  };

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      <FormField label="Email">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
      </FormField>
      <FormField label="Пароль">
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
      </FormField>
      <Button type="submit">Войти</Button>
      {loginError && <p style={{ color: 'red' }}>{loginError}</p>}
      {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
    </form>
  );
};