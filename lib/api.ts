import axios from 'axios';

// Тип однієї нотатки, таку структуру повертає бекенд
export type Note = {
  id: string;
  title: string;
  content: string;
  categoryId: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
};

// Тип відповіді для списку нотаток
export type NoteListResponse = {
  notes: Note[];
  total: number;
};

// Базова адреса API (щоб у запитах писати лише "/notes")
axios.defaults.baseURL = 'https://next-v1-notes-api.goit.study';

// Допоміжна функція для штучної затримки (щоб було видно loading)
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Отримати список нотаток
export const getNotes = async () => {
  // Почекаємо 1 секунду, щоб loading було видно
  await delay(1000);
  const res = await axios.get<NoteListResponse>('/notes');
  return res.data; // { notes: [...], total: number }
};

// Отримати одну нотатку за її id
export const getSingleNote = async (id: string) => {
  const res = await axios.get<Note>(`/notes/${id}`);
  return res.data; // одна Note
};
