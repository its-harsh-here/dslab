// The "Star on GitHub" link in the header: it leads to the project's repository.
// On a phone only the icon and "Star" are drawn; screen readers still get the
// whole name (styles.css hides the rest visually, not from them).
const REPOSITORY_URL = 'https://github.com/its-harsh-here/dslab';

export function StarLink() {
  return (
    <a className="star-link" href={REPOSITORY_URL} target="_blank" rel="noreferrer" title="Open the project on GitHub">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1L3.2 9.6l6.1-.8z" />
      </svg>
      <span>Star<span className="star-link-rest"> on GitHub</span></span>
    </a>
  );
}
