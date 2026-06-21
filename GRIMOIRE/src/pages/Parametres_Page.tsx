import "@styles/Body_Parametre.css";

import StarBackground from "@components/Element_page/StarBackground";
import Header from "@components/Element_page/header";
import Body from "@components/Element_page/body_Parametre";
import Footer from "@components/Element_page/footer";

import type { HeaderType } from "@data/Header/HeaderType";

import BackButton from "@components/BackButton/Back_Button";
import { useAuth } from "@components/context/AuthContext";

export function Parametres() {
	const { user } = useAuth();
	let type_header: HeaderType = "LANDING";

	if (user) {
		type_header = "WORLD";
	}

	return (
		<>
			<StarBackground />
			<Header type={type_header} />
			<BackButton />
			<Body />
			<Footer />
		</>
	);
}
