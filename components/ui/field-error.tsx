type FieldErrorProps = {
  id: string;
  message?: string;
};

/** Error text for one input. Pair `id` with the input's `aria-describedby`. */
export function FieldError({ id, message }: FieldErrorProps) {
  if (!message) {
    return null;
  }
  return (
    <p id={id} className="text-sm text-red-700 ink:text-marker-soft">
      {message}
    </p>
  );
}
