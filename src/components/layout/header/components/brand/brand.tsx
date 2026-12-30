import styles from '../../header.module.css';

type BrandProps = { path: string; label: string };

export function Brand({ path, label }: BrandProps) {
  const lastSlash = path.lastIndexOf('/') + 1;

  return (
    <a className={styles.brand} href='#inicio' aria-label={label}>
      <span>{path.slice(0, lastSlash)}</span>
      {path.slice(lastSlash)}
    </a>
  );
}
