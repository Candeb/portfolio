import { useState, type FormEvent } from "react";
import { profile } from "@/content/site";

type Fields = {
  name: string;
  email: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const emptyFields: Fields = {
  name: "",
  email: "",
  message: "",
};

function validate(values: Fields): Errors {
  const errors: Errors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Escribí tu nombre.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Ingresá un correo válido.";
  }

  if (values.message.trim().length < 12) {
    errors.message = "Contame un poco más, aunque sea un párrafo corto.";
  }

  return errors;
}

const fieldClass =
  "mt-2 w-full border border-line bg-transparent px-4 py-3 text-ink outline-none transition-colors placeholder:text-faint focus:border-accent";

export function ContactForm() {
  const [values, setValues] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  function update(field: keyof Fields, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("");
      return;
    }

    const subject = encodeURIComponent(`Portfolio — mensaje de ${values.name.trim()}`);
    const body = encodeURIComponent(
      `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`,
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("Se abrió tu cliente de correo con el mensaje listo para enviar.");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5">
      <div>
        <label htmlFor="nombre" className="text-sm font-medium">
          Nombre
        </label>
        <input
          id="nombre"
          name="nombre"
          autoComplete="name"
          value={values.name}
          onChange={(event) => update("name", event.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "nombre-error" : undefined}
          className={fieldClass}
        />
        {errors.name ? (
          <p id="nombre-error" className="mt-2 text-sm text-danger">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="correo" className="text-sm font-medium">
          Correo
        </label>
        <input
          id="correo"
          name="correo"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(event) => update("email", event.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "correo-error" : undefined}
          className={fieldClass}
        />
        {errors.email ? (
          <p id="correo-error" className="mt-2 text-sm text-danger">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="mensaje" className="text-sm font-medium">
          Mensaje
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={6}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "mensaje-error" : undefined}
          className={fieldClass}
        />
        {errors.message ? (
          <p id="mensaje-error" className="mt-2 text-sm text-danger">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-canvas transition-colors duration-300 hover:bg-accent hover:text-cream"
        >
          Preparar mensaje
        </button>
        <p className="text-sm text-faint">
          Todavía no hay servidor: el formulario abre tu correo hacia {profile.email}.
        </p>
      </div>

      {status ? (
        <p role="status" className="text-sm text-accent">
          {status}
        </p>
      ) : null}
    </form>
  );
}
