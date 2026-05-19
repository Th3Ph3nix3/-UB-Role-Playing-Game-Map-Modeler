export function ChoixOptions(props: {
	onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
	const modifyUsername = "Modify username";
	const modifyPassword = "Modify password";
	const modifyEmail = "Modify email address";
	const deleteAccount = "Delete account";

	return (
		<>
			<div className="ChoixOptionsContainer">
				<div className="OptionContainer">
					<div className="changeUsernameOption">
						<button
							id="buttonModifyUsername"
							onClick={(e) => props.onClick(e)}
							className="form-selection-button-parameters"
						>
							<p>{modifyUsername}</p>
						</button>
					</div>
					<div className="modifyEmailOption">
						<button
							id="buttonModifyEmail"
							onClick={(e) => props.onClick(e)}
							className="form-selection-button-parameters"
						>
							<p>{modifyEmail}</p>
						</button>
					</div>
					<div className="modifyPasswordOption">
						<button
							id="buttonModifyPassword"
							onClick={(e) => props.onClick(e)}
							className="form-selection-button-parameters"
						>
							<p>{modifyPassword}</p>
						</button>
					</div>
					<div className="deleteAccountOption">
						<button
							id="buttonDeleteAccount"
							onClick={(e) => props.onClick(e)}
							className="form-selection-button-parameters"
						>
							<p>{deleteAccount}</p>
						</button>
					</div>
				</div>
			</div>
		</>
	);
}
