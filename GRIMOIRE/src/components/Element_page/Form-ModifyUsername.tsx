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
		newUsername: z
			.string()
			.min(3, "Username must contain at least 3 characters")
			.max(30, "Username must not exceed 30 characters")
			.regex(
				/^[a-zA-Z0-9_]+$/,
				"Username can only contain letters, numbers and underscores",
			),
		newUsername2: z.string(),
	})
	.refine((data) => data.newUsername === data.newUsername2, {
		message: "Usernames are not identical",
		path: ["newUsername2"],
	});

type FormData = z.infer<typeof formSchema>;

export default function ModifyUsernameForm() {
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
				body: JSON.stringify({ username: submittedData.newUsername }),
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
			<h1>Change your username</h1>
			<form
				className="ensemble"
				style={{ display: "flex", flexDirection: "column" }}
				onSubmit={handleSubmit(onSubmit)}
			>
				<TextField
					label="New username"
					Labelregister="newUsername"
					placeholder="Enter your new username"
					required
					register={register}
					erreur={{
						message: errors.newUsername?.message,
						visible: !!errors.newUsername,
					}}
				/>
				<TextField
					label="Confirm new username"
					Labelregister="newUsername2"
					placeholder="Confirm your new username"
					required
					register={register}
					erreur={{
						message: errors.newUsername2?.message,
						visible: !!errors.newUsername2,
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
