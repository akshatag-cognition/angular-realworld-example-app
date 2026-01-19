import { Errors } from '../../types';

interface ListErrorsProps {
  errors: Errors | null;
}

export function ListErrors({ errors }: ListErrorsProps) {
  if (!errors || !errors.errors) {
    return null;
  }

  const errorList = Object.entries(errors.errors).flatMap(([key, messages]) =>
    messages.map(message => `${key} ${message}`),
  );

  if (errorList.length === 0) {
    return null;
  }

  return (
    <ul className="error-messages">
      {errorList.map((error, index) => (
        <li key={index}>{error}</li>
      ))}
    </ul>
  );
}
