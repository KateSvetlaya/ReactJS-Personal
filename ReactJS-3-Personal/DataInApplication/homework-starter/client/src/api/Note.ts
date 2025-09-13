// api.ts
export interface Note {
  title: string;
  text: string;
}

export interface NoteGet {
  title: string;
  text: string;
  id: string;
  userId: string;
  createdAt: number;
}

export interface NoteList {
  list: NoteGet[];
  pageCount: number;
}

export interface NotePagination {
  page?: number;
  pageSize?: number;
}
export async function createNote(note: Note): Promise<void> {
  try {
    const response = await fetch('/api/notes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(note),
    });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.message || `Ошибка ${response.status}`);
    }
    return
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function getAllNotes(pagination: NotePagination): Promise<NoteList> {
  try {
    const queryParams = new URLSearchParams({
      page: pagination?.page ? pagination.page.toString() : "1",
      pageSize: pagination?.pageSize ? pagination.pageSize.toString() : "10",
    });

    const url = `/api/notes?${queryParams.toString()}`;

    const response = await fetch(url, {
      method: 'GET',
      credentials: 'include',
    });

    if (!response.ok) throw new Error(`Ошибка ${response.status}`);

    const data: NoteList = await response.json();
    console.log('response', data);

    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}