import { z } from "zod";
import { type SubmitHandler, useForm } from "react-hook-form";
import { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";

import TextField from "@components/text-field";
import PasswordInput from "@components/passwordInput";
import BackButton from "@components/BackButton/Back_Button.tsx";

const CONFIRMATION_SENTENCE = "I confirm that I want to delete my account";

const formSchema = z.object({
  AdresseMail: z
    .email("Veuillez rentrer un mail valide")
    .min(1, "Veuillez rentrer un mail valide"),
  Password: z
    .string()
    .min(12, "Le mot de passe doit contenir au moins 12 caractères"),
  Confirmation: z.string().refine((val) => val === CONFIRMATION_SENTENCE, {
    message: `Vous devez recopier exactement : "${CONFIRMATION_SENTENCE}"`,
  }),
});

type FormData = z.infer<typeof formSchema>;

const Body = function () {
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit: SubmitHandler<FormData> = (data) => {
    setIsDeleting(true);
    setError(null);

    const requestOptions = {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mail: data.AdresseMail,
        password: data.Password,
      }),
    };

    fetch("", requestOptions)
      .then((response) => {
        if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
        return response.json();
      })
      .then(() => {
        console.log("Compte supprimé avec succès");
      })
      .catch((err) => {
        console.error("Erreur:", err);
        setError(err.message);
      })
      .finally(() => {
        setIsDeleting(false);
      });
  };

  return (
    <>
      <BackButton />
      <div className="delete-account-wrapper">
        <div className="delete-account-card">
          {/* Header */}
          <div className="delete-account-header">
            <h1 className="h1_delete">Delete your account</h1>
            <p className="h3_delete">
              Are you sure you want to delete your account?{" "}
              <strong>This action cannot be undone.</strong>
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="delete-account-form"
          >
            <div className="delete-field-group">
              <TextField
                label="Enter your email address"
                placeholder="your@email.com"
                required
                Labelregister="AdresseMail"
                register={register}
                erreur={{
                  message: errors.AdresseMail?.message,
                  visible: !!errors.AdresseMail,
                }}
              />
            </div>

            <div className="delete-field-group">
              <PasswordInput
                label="Enter your password"
                placeholder="Your password"
                required
                Labelregister="Password"
                register={register}
                erreur={{
                  message: errors.Password?.message,
                  visible: !!errors.Password,
                }}
              />
            </div>

            <div className="delete-field-group">
              <TextField
                label={
                  <>
                    Copy this sentence exactly:{" "}
                    <i className="confirmation-sentence">
                      {CONFIRMATION_SENTENCE}
                    </i>
                  </>
                }
                placeholder={CONFIRMATION_SENTENCE}
                required
                Labelregister="Confirmation"
                register={register}
                erreur={{
                  message: errors.Confirmation?.message,
                  visible: !!errors.Confirmation,
                }}
              />
            </div>

            {error && (
              <div className="delete-global-error" role="alert">
                <span>⚠</span> {error}
              </div>
            )}

            <button
              className="button_delete"
              type="submit"
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting…" : "Delete my account"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Body;
