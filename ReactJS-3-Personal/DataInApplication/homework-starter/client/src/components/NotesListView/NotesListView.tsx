import "./NotesListView.css";
import { NoteView } from "../NoteView";
import { getAllNotes, NoteGet } from "../../api/Note";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { queryClient } from "../../api/queryClient";

export const NotesListView = () => {
  const pagination = { page: 0, pageSize: 10 }; // КАТЯ НЕ ЗАБУДЬ ПРО ПАГИНАЦИЮ В СЕЛЕКТОРЕ И КВЕРИ КЛИЕНТЕ
  const [notes, setNotes] = useState<NoteGet[]>([]);
  const [pageCount, setPageCount] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const noteApi = useQuery({
    queryFn: () => getAllNotes(pagination),
    queryKey: ['notes', 'all'],
    retry: 0
  },
    queryClient
  );

  useEffect(() => {
    const fetchNotes = async () => { // КАТЯ НЕ ЗАБУДЬ СДЕЛАТЬ ЭТО ХУКОМ
      try {
        setError(null);
        setLoading(true);
        const data = await getAllNotes(pagination); // ожидаемый тип data: { list: NoteGet[], pageCount: number }
        setNotes(data.list);
        setPageCount(data.pageCount);
      } catch (err) {
        if (err instanceof Error) {
          setError(`Ошибка получения заметок: ${err.message}`);
        } else {
          setError('Ошибка получения заметок. Проверьте данные и попробуйте снова.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  if (loading) return <div>Загрузка заметок...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <ul className="note-list-view">
      {notes.map(note => (
        <li key={note.id}>
          <NoteView note={note} />
        </li>
      ))}
    </ul>
  );
};