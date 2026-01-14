export default function Alert({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <div className="alert">
      <div className="alert-title">{title}</div>
      <div className="alert-msg">{message}</div>
    </div>
  );
}
