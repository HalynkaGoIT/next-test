import css from './Header.module.css';
import Link from 'next/link';

const Header = () => {
  return (
    <header className={css.header}>
      <Link href="/" aria-label="Home">
        NoteHub
      </Link>
      <nav>
        <ul className={css.navigation}>
          <li>
            <Link className={css.link} href="/">
              Home
            </Link>
          </li>
          <li>
            <Link className={css.link} href="/notes">
              Notes
            </Link>
          </li>
          <li>
            <Link className={css.link} href="/profile">
              Profile
            </Link>
          </li>
          <li>
            <Link className={css.link} href="/about">
              About
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
