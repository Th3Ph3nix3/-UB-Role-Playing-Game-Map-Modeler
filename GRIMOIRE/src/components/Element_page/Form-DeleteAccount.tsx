import { z } from "zod";
import { type SubmitHandler, useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { WarningIcon } from "@phosphor-icons/react";

import { zodResolver } from "@hookform/resolvers/zod";

import TextField from "@components/text-field";
import PasswordInput from "@components/passwordInput";

import { useUser } from "@components/context/UserInfoContext";

const formSchema = z
	.object({
		Pseudo: z.string().min(1, "Please enter your username"),
		Password: z.string().min(12, "Password must be 12-letters at least"),
		Password2: z.string(),
	})
	.refine((data) => data.Password === data.Password2, {
		message: "Passwords are not the same",
		path: ["password2"], // L'erreur apparaîtra sur le champ password2
	});

type FormData = z.infer<typeof formSchema>;

export default function DeleteAccountForm() {
	const { user } = useUser();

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
				method: "DELETE", // Utilise POST au lieu de PUT
				headers: {
					"Content-Type": "application/json", // Ajoute le header
				},
			};

			fetch("http://localhost/api/users/" + user?.id_user, requestOptions)
				.then((response) => {
					if (!response.ok) {
						throw new Error(`HTTP error: ${response.status}`);
					}
					return response.json();
				})
				.then((data) => {
					console.log("Success:", data);
					// Réinitialise le formulaire après succès
					setSubmittedData(null);
					setError(null);
				})
				.catch((error) => {
					console.error("Error:", error);
					setError(error.message);
				});
		}
	}, [submittedData]);

	return (
		<>
			<h1>Delete your account</h1>
			<form onSubmit={handleSubmit(onSubmit)}>
				<div>
					<TextField
						label="Username"
						Labelregister="Pseudo"
						placeholder="Enter your text here"
						required
						register={register}
						erreur={{
							message: errors.Pseudo?.message,
							visible: !!errors.Pseudo,
						}}
					/>
					<PasswordInput
						label="Password"
						Labelregister="Password"
						placeholder="Enter your text here"
						required
						register={register}
						erreur={{
							message: errors.Password?.message,
							visible: !!errors.Password,
						}}
					/>
				</div>

				<button className="Validation" type="submit">
					Confirm
				</button>
			</form>

			<div className="LabelWarningBoutonConfirmation">
				<span className="WarningIconBoutonConfirmation">
					<WarningIcon weight="bold" size={64} fill="#403636" />
				</span>
				<b>Warning : this can't be undone</b>
			</div>

			{error && <div className="error">Error : {error}</div>}
		</>
	);
}
