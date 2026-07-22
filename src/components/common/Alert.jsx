/**
 * Reusable feedback banner for success and error messages returned
 * from form submissions and API calls.
 */

export default function Alert({ type = "info", message, title, children, ...props }) {
  if (!message) return null;
  
  return (
    <div className={`alert alert-${type}`} {...props}>
      {title && <strong>{title}: </strong>}
      {message}
      {children}
    </div>
  );
}