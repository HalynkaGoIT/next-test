import { getNotes } from '@/lib/api';
import NoteList from '@/components/NoteList/NoteList';

const NotesPage = async () => {
  // Цей код виконується на сервері (SSR)
  const response = await getNotes();

  return (
    <section>
      <h1>Notes List</h1>
      {response.notes.length > 0 ? (
        <NoteList notes={response.notes} />
      ) : (
        <p>No notes found.</p>
      )}
    </section>
  );
};

export default NotesPage;
