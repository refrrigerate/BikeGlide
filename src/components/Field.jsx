import { useId } from 'react';
// Reusable input: label + control + error, wired for screen readers.
export default function Field({ label, error, hint, as: As = "input", inputRef, children, ...props }) {
  const id = useId();
  return (
    <div className={'field' + (error ? ' bad' : '')}>
      <label htmlFor={id}>{label}</label>
      <As id={id} ref={inputRef} aria-invalid={!!error} aria-describedby={error ? id + 'e' : undefined} {...props}>{children}</As>
      {error ? <small id={id + 'e'} className="err">{error}</small> : hint && <small>{hint}</small>}
    </div>
  );
}
