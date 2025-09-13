import React, { useState } from "react";
import { FormField } from "../FormField";
import { Button } from "../Button";
import { registerUser, logoutUser } from "../../api/Authorize";
import { validateRegisterData } from "./validation";
import { NoteForm } from "../NoteForm";
import { queryClient } from "../../api/queryClient";

export const RegisterForm = () => {
  const [username, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState<null | {
    id: string;
    username: string;
    email: string;
    password: string;
  }>(null);
  
  // Новый стейт: управляет отображением формы
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const handleRegister = async () => {
    setError(null);
    setSuccess(null);
    setUserData(null);
    
    const errors = validateRegisterData(email, username, password);
    if (errors.length > 0) {
      setError(errors.join("; "));
      return;
    }
    setLoading(true);
    try {
      const response = await registerUser({ username, email, password });
      if (response) {
        setUserData({ id: response.id, username, email, password });
        setSuccess("Пользователь успешно зарегистрирован!");
        setIsAuthenticated(true); // вход выполнен
        await queryClient.invalidateQueries(['users', 'me']);// here we do fetch os user

      } else {
        setError("Не удалось зарегистрировать пользователя");
      }
    } catch (err) {
      setError("Ошибка регистрации. Попробуйте позже.");
    } finally {
      setLoading(false);
    }
  };


  if (!isAuthenticated) {
    // отображаем форму регистрации/авторизации
    return (
      <form className="register-form" onSubmit={(e) => { e.preventDefault(); handleRegister(); }}>
        {/* Поля для регистрации */}
        <FormField label="Имя">
          <input
            value={username}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={loading}
            style={{marginBottom: '12px'}}
          />
        </FormField>
        <FormField label="Email">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
            style={{marginBottom: '12px'}}
          />
        </FormField>
        <FormField label="Пароль">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />
        </FormField>

        {/* Кнопка зарегистрироваться */}
        <Button type="submit" isDisabled={loading} style={{marginTop: '12px'}}>
          {loading ? "Загрузка..." : "Зарегистрироваться"}
        </Button>

        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}
      </form>
    );
  }

  // если авторизация успешна — показываем заметки и кнопку выхода
  // return (
  //   <div>
  //     <p>Вы авторизованы как {userData?.username}</p>
  //     <Button onClick={handleLogout} isDisabled={loading}>
  //       {loading ? "Выход..." : "Выход"}
  //     </Button>

  //     {/* {error && <p style={{ color: "red" }}>{error}</p>}
  //     {success && <p style={{ color: "green" }}>{success}</p>} */}

  //     <hr />

  //     {/* Загружайте заметки */}
  //     {/* <NoteForm /> */}
  //   </div>
  // );
};