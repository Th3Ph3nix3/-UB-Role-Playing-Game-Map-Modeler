import { z } from "zod";
import { type SubmitHandler, useForm } from "react-hook-form";
import { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { zodResolver } from "@hookform/resolvers/zod";

import TextField from "@components/text-field";
import PasswordInput from "@components/passwordInput";
import Checkbox from "@components/checkbox";

import { useAuth } from "@components/context/AuthContext";

const formSchema = z.object({
  AdresseMail: z
    .email("Veuillez rentrer un mail valide")
    .min(1, "Veuillez rentrer un mail valide"),
  Password: z
    .string()
    .min(12, "Le mot de passe doit contenir au moins 12 caractères"),
});

type FormData = z.infer<typeof formSchema>;

const LoginForm = function () {
  const { login } = useAuth();

  const navigate = useNavigate();

  const [submittedData, setSubmittedData] = useState<FormData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit: SubmitHandler<FormData> = (data) => {
    setSubmittedData(data);
    setError(null);
  };

  useEffect(() => {
    if (submittedData) {
      const requestOptions = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mail: submittedData.AdresseMail,
          password: submittedData.Password,
        }),
      };

      fetch("http://localhost/api/login", requestOptions)
        .then((response) => {
          if (!response.ok) {
            if (response.status == 404 || response.status == 401) throw new Error(`No account was found with this email address/password combination.`);
            throw new Error(`A problem has occurred`);
          }
          return response.json();
        })
        .then((data) => {
          console.log("Succès:", data);

          const { id_user, username  } = data.data as {
            id_user: number;
            username: string;
          };

          login({ id_user, nom: username , address_mail: submittedData.AdresseMail })

          setSubmittedData(null);
          setError(null);
          navigate("/lobby");
        })
        .catch((error) => {
          console.error("Erreur:", error);
          setError(error.message);
        });
    }
  }, [submittedData]);

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="form-connect">
        <TextField
          label="Email Address"
          placeholder="Enter your text"
          required
          Labelregister="AdresseMail"
          register={register}
          erreur={{
            message: errors.AdresseMail?.message,
            visible: !!errors.AdresseMail,
          }}
        />

        <PasswordInput
          label="Password"
          placeholder="Enter your text"
          required
          Labelregister="Password"
          register={register}
          erreur={{
            message: errors.Password?.message,
            visible: !!errors.Password,
          }}
        />
        <Checkbox
          label="Remember me"
          isChecked={false}
          className="remember-me"
        />
        <button className="Validation" type="submit">
          Log in
        </button>
      </form>

      {error && <div className="error">{error}</div>}
    </>
  );
};

export default LoginForm;
