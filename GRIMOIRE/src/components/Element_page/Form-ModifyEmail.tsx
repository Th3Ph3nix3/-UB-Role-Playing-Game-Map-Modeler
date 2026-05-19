import { useState, useEffect } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { WarningIcon } from "@phosphor-icons/react";
import { z } from "zod";
import { useUser } from "@components/context/UserInfoContext";
import TextField from "@components/text-field";

interface User {
	id_user: number;
}

const formSchema = z
	.object({
		newEmail: z.string().email("Please enter a valid email address"),
		newEmail2: z.string(),
	})
	.refine((data) => data.newEmail === data.newEmail2, {
		message: "Emails are not identical",
		path: ["newEmail2"],
	});

type FormData = z.infer<typeof formSchema>;

export default function ModifyEmailForm() {
	// const { user } = useUser();
	// la ligne suivante est à supprimer
	const user = null as User | null;

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<FormData>({
		resolver: zodResolver(formSchema),
	});

	const [submittedData, setSubmittedData] = useState<FormData | null>(null);
	const [error, setError] = useState<string | null>(null);

	const onSubmit: SubmitHandler<FormData> = (data) => {
		setSubmittedData(data);
		setError(null);
	};

	useEffect(() => {
		if (submittedData) {
			fetch("http://localhost/api/users/" + user?.id_user, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email: submittedData.newEmail }),
			})
				.then((response) => {
					if (!response.ok)
						throw new Error(`HTTP error: ${response.status}`);
					return response.json();
				})
				.then((data) => {
					console.log("Success :", data);
					setSubmittedData(null);
					setError(null);
				})
				.catch((error) => {
					console.error("Error :", error);
					setError(error.message);
				});
		}
	}, [submittedData]);

	return (
		<>
			<h1>Change your email</h1>
			<form
				className="ensemble"
				style={{ display: "flex", flexDirection: "column" }}
				onSubmit={handleSubmit(onSubmit)}
			>
				<TextField
					label="New email"
					Labelregister="newEmail"
					placeholder="Enter your new email"
					required
					register={register}
					erreur={{
						message: errors.newEmail?.message,
						visible: !!errors.newEmail,
					}}
				/>
				<TextField
					label="Confirm new email"
					Labelregister="newEmail2"
					placeholder="Confirm your new email"
					required
					register={register}
					erreur={{
						message: errors.newEmail2?.message,
						visible: !!errors.newEmail2,
					}}
				/>
				<button className="Validation" type="submit">
					Confirm
				</button>
			</form>
			<div className="LabelWarningBoutonConfirmation">
				<span className="WarningIconBoutonConfirmation">
					<WarningIcon weight="bold" size={48} fill="#a5beca" />
				</span>
				<b>Warning : this can't be undone.</b>
			</div>
			{error && <div className="error">Erreur: {error}</div>}
		</>
	);
}
