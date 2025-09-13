import { useState } from "react";
import { FormField } from "../FormField";
import { Button } from "../Button";
import "./NoteForm.css";
import { createNote } from "../../api/Note";
import { queryClient } from "../../api/queryClient";

export const NoteForm = () => {
  // Состояния для данных формы
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  // Ошибки валидации
  const [errors, setErrors] = useState<{ title?: string; text?: string }>({});
  // Статус запроса
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{ title: string; text: string } | null>(null);

  // Валидация данных
  const validate = () => {
    const newErrors: { title?: string; text?: string } = {};
    if (title.trim().length < 5) {
      newErrors.title = 'Заголовок должен содержать не менее 5 символов';
    }
    if (text.trim().length < 11 || text.trim().length > 300) {
      newErrors.text = 'Текст должен содержать от 11 до 300 символов';
    }
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      // Есть ошибки, не отправлям
      return;
    }

    setStatus('loading');
    setServerError(null);
    setSubmittedData(null);

    try {
       await createNote({title, text})
      // успех
      setStatus('success');
      setSubmittedData({ title, text });
      await queryClient.invalidateQueries(['notes', 'all']);
      
      // очищаем поля
      setTitle('');
      setText('');
    } catch (err: any) {
      setStatus('error');
      setServerError(err.message || 'Произошла ошибка');
    }
  };

  return (
    <form className="note-form" onSubmit={handleSubmit} noValidate>
      <FormField label="Заголовок">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={status === 'loading'}
        />
        {errors.title && <div className="error">{errors.title}</div>}
      </FormField>
      <FormField label="Текст">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={status === 'loading'}
        />
        {errors.text && <div className="error">{errors.text}</div>}
      </FormField>
      <Button type="submit" isDisabled={status === 'loading'}>
        {status === 'loading' ? 'Отправка...' : 'Сохранить'}
      </Button>

      {/* Подсказки/ошибки */}
      {status === 'error' && serverError && (
        <div className="error-message">Ошибка: {serverError}</div>
      )}

      {status === 'success' && submittedData && (
        <div className="success-message">
          Заметка успешно создана!<br />
          <strong>Заголовок:</strong> {submittedData.title}<br />
          <strong>Текст:</strong> {submittedData.text}
        </div>
      )}
    </form>
  );
};