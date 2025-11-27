import Link from 'next/link';
import type { Note } from '@/lib/api';

type Props = {
  item: Note;
};

const NoteItem = ({ item }: Props) => {
  return (
    <li>
      {/* Посилання на сторінку нотатки /notes/[id] */}
      <Link href={`/notes/${item.id}`}>{item.title}</Link>
    </li>
  );
};

export default NoteItem;
