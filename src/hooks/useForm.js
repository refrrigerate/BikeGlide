import { useState, useCallback } from 'react';
// Controlled form hook. Errors show only after a field is touched or submit is tried
// (fixes the "everything is red on load" problem in the earlier version).
export default function useForm(initial, validate) {
  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState({});
  const errors = validate(values);
  const onChange = useCallback((e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value })), []);
  const onBlur = useCallback((e) => setTouched((t) => ({ ...t, [e.target.name]: true })), []);
  const showError = (name) => (touched[name] ? errors[name] : undefined);
  const handleSubmit = (fn) => (e) => {
    e.preventDefault();
    setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])));
    if (Object.keys(errors).length === 0) fn(values);
  };
  const reset = (next = initial) => { setValues(next); setTouched({}); };
  return { values, errors, onChange, onBlur, showError, handleSubmit, reset };
}
