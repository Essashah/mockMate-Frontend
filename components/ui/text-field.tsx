import { useId, type ComponentProps } from "react";

import { FieldError } from "./field-error";
import { Input } from "./input";
import { Label } from "./label";

type TextFieldProps = Omit<ComponentProps<"input">, "id"> & {
  label: string;
  name: string;
  error?: string;
  hint?: string;
};

/** Label, input, hint and error wired together for screen readers. */
export function TextField({ label, error, hint, className, ...inputProps }: TextFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const showHint = Boolean(hint) && !error;
  const describedBy = error ? errorId : showHint ? hintId : undefined;

  return (
    <div className={className}>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className="mt-1.5"
        {...inputProps}
      />
      {showHint && (
        <p id={hintId} className="mt-1.5 text-sm text-slate-500 ink:text-bone-dim">
          {hint}
        </p>
      )}
      <div className="mt-1.5 empty:hidden">
        <FieldError id={errorId} message={error} />
      </div>
    </div>
  );
}
