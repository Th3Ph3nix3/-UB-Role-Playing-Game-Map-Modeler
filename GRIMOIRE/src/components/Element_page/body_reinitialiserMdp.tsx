import ModifyPasswordForm from "@components/Element_page/Form-ModifyPassword";

import { Link } from "react-router-dom";

const Body = function () {
	return (
		<main>
			<div className="ReinitialiserMdp">
				<div className="champsReinitialiserMdp">
					<ModifyPasswordForm />
				</div>
				<p className="retour">
					I remember my password,{" "}
					<Link to="/Connect" className="link">
						log in.
					</Link>
				</p>
			</div>
		</main>
	);
};

export default Body;
