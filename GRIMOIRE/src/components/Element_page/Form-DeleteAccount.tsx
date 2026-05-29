import { z } from "zod";
import { type SubmitHandler, useForm } from "react-hook-form";
import { useState } from "react";
import { WarningIcon } from "@phosphor-icons/react";
import { zodResolver } from "@hookform/resolvers/zod";
import PasswordInput from "@components/passwordInput";
import { useUser } from "@components/context/UserInfoContext";

// ✅ Un seul champ : juste le mot de passe pour confirmer l'identité
const formSchema = z.object({
	Password: z.string().min(1, "Please enter your password"),
});

type FormData = z.infer<typeof formSchema>;

export default function DeleteAccountForm() {
	const { user } = useUser();
	const [error, setError] = useState<string | null>(null);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<FormData>({
		resolver: zodResolver(formSchema),
	});

	// ✅ Requête directement dans onSubmit, pas besoin de useEffect ici
	const onSubmit: SubmitHandler<FormData> = (data) => {
		fetch("http://localhost/api/users/" + user?.id_user, {
			method: "DELETE",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ password: data.Password }),
		})
			.then((response) => {
				if (!response.ok)
					throw new Error(`HTTP error: ${response.status}`);
				return response.json();
			})
			.then((data) => {
				console.log("Success:", data);
				setError(null);
				// navigate("/");
			})
			.catch((error) => {
				console.error("Error:", error);
				setError(error.message);
			});
	};

	return (
		<>
			<h1>Delete your account</h1>
			<form className="ensemble" onSubmit={handleSubmit(onSubmit)}>
				<PasswordInput
					label="Password"
					Labelregister="Password"
					placeholder="Enter your password"
					required
					register={register}
					erreur={{
						message: errors.Password?.message,
						visible: !!errors.Password,
					}}
				/>
				<button className="Validation delete-btn" type="submit">
					Delete my account
				</button>
			</form>
			<div className="LabelWarningBoutonConfirmation">
				<span className="WarningIconBoutonConfirmation">
					<WarningIcon weight="bold" size={48} fill="#a5beca" />
				</span>
				<b>Warning : this action is permanent and cannot be undone.</b>
			</div>
			{error && <div className="error">Error : {error}</div>}
		</>
	);
}
