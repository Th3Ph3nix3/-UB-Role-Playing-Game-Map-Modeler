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
    .string()
    .email("Please enter a valid email address")
    .min(1, "Please enter a valid email address"),
  Password: z
    .string()
    .min(12, "Password must be at least 12 characters long"),
  Confirmation: z.string().refine((val) => val === CONFIRMATION_SENTENCE, {
    message: `You must copy exactly: "${CONFIRMATION_SENTENCE}"`,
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

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setIsDeleting(true);
    setError(null);

    try {
      // Step 1: Login to verify email + password and retrieve the user id
      const loginResponse = await fetch("http://127.0.0.1/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mail: data.AdresseMail,
          password: data.Password,
        }),
      });

      const loginData = await loginResponse.json();

      if (loginResponse.status === 404) {
        throw new Error("No account found with this email address.");
      }
      if (loginResponse.status === 401) {
        throw new Error("Incorrect password.");
      }
      if (!loginResponse.ok) {
        throw new Error("An error occurred while verifying your account.");
      }

      const id_user = loginData.data.id_user;

      // Step 2: Delete the account using the retrieved id
      const deleteResponse = await fetch(
        `http://127.0.0.1/api/users/${id_user}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (!deleteResponse.ok) {
        throw new Error("An error occurred while deleting your account.");
      }

      console.log("Account successfully deleted");
      // Redirect or clear context here if needed

    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setIsDeleting(false);
    }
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
                label="Email address"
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
                label="Password"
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
                {error}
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