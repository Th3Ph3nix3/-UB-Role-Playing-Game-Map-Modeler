import { useState } from "react";

import { ChoixOptions } from "@components/Parametres/ChoixOptions";

import ModifyUsernameForm from "@components/Element_page/Form-ModifyUsername";
import ModifyPasswordForm from "@components/Element_page/Form-ModifyPassword";
import DeleteAccountForm from "@components/Element_page/Form-DeleteAccount";
import ModifyEmailForm from "@components/Element_page/Form-ModifyEmail";

function afficherPage(nomPage: string) {
	switch (nomPage) {
		case "buttonModifyUsername":
			return <ModifyUsernameForm />;
		case "buttonModifyPassword":
			return <ModifyPasswordForm />;
		case "buttonDeleteAccount":
			return <DeleteAccountForm />;
		case "buttonModifyEmail":
			return <ModifyEmailForm />;
		default:
			return <ModifyUsernameForm />; // page par défaut au moment de l'affichage
	}
}

const Body = function () {
	const [pageActive, setPageActive] = useState<string>("");

	function changerPage(e: React.MouseEvent<HTMLButtonElement>) {
		const id = e.currentTarget.id;
		setPageActive(id);
	}

	return (
		<>
			<div className="Parametres">
				<ChoixOptions
					onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
						changerPage(e)
					}
				/>

				<div className="wrapper-parametre-container">
					<div className="ParametreContainer">
						{afficherPage(pageActive)}
					</div>
				</div>
			</div>
		</>
	);
};

export default Body;
