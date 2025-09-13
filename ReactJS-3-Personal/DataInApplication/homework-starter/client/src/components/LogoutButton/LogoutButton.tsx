import { useState } from "react";
import { logoutUser } from "../../api/Authorize";
import { Button } from "../Button";
import "./LogoutButton.css";
import { queryClient } from "../../api/queryClient";

export const LogoutButton = () => {

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const handleLogout = async () => {
      setError(null);
      setSuccess(null);
      setLoading(true);
      try {
        await logoutUser(); // API для выхода
        await queryClient.invalidateQueries(['users', 'me']);
      
        setSuccess("Вы успешно вышли из системы.");
      } catch (err) {
        setError("Ошибка при выходе. Попробуйте позже.");
      } finally {
        setLoading(false);
      }
    };
  return (
      <Button onClick={handleLogout} isDisabled={loading}>
        {loading ? "Выход..." : "Выход"}
      </Button>
  );
};
