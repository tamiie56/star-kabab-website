export default function Field({ label, as: Tag = 'input', hint, children, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <Tag {...props}>{children}</Tag>
      {hint && <small>{hint}</small>}
    </label>
  );
}
