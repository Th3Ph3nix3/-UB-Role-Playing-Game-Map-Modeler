import {
	UserIcon,
	LockKeyIcon,
	EnvelopeIcon,
	TrashIcon,
} from "@phosphor-icons/react";

export function ChoixOptions(props: {
	onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
	pageActive: string;
}) {
	const buttons = [
		{
			id: "buttonModifyUsername",
			label: "Modify username",
			icon: <UserIcon size={22} weight="bold" />,
		},
		{
			id: "buttonModifyEmail",
			label: "Modify email address",
			icon: <EnvelopeIcon size={22} weight="bold" />,
		},
		{
			id: "buttonModifyPassword",
			label: "Modify password",
			icon: <LockKeyIcon size={22} weight="bold" />,
		},
		{
			id: "buttonDeleteAccount",
			label: "Delete account",
			icon: <TrashIcon size={22} weight="bold" />,
		},
	];

	return (
		<div className="ChoixOptionsContainer">
			<div className="OptionContainer">
				{buttons.map(({ id, label, icon }) => (
					<button
						key={id}
						id={id}
						onClick={(e) => props.onClick(e)}
						className={`form-selection-button-parameters${
							props.pageActive === id ? " active" : ""
						}${id === "buttonDeleteAccount" ? " danger" : ""}`}
					>
						{icon}
						{label}
					</button>
				))}
			</div>
		</div>
	);
}
