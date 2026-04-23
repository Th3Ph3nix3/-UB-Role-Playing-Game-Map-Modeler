import Dice from "@components/Dice";
import { Link } from "react-router-dom";
import LoginForm from "@components/Element_page/Form-Connect";

const Body = function () {
  return (
    <main>
      <h2>Welcome to Atlas !</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.
      </p>
      <div className="why-creating-account">
        <h3>Why creating an account ?</h3>
        <p>The goal of Atlas is to centralize your creations.</p>
        <p>Having an account allows you to :</p>
        <ul>
          <li>access your creations wherever and whenever you want.</li>
          <li>have an online version saved on our servers</li>
          <li>get help if something goes wrong !</li>
        </ul>
        <p>
          And that doesn't stop you from saving, importing and exporting your
          worlds from your computer
        </p>
      </div>
      <LoginForm />
      <p>
        J'ai perdu mon <Link to="/ReinitialiserMdp">mot de passe</Link>
      </p>
      <p className="create_account_p">
        Vous n'avez pas encore de compte ? Vous pouvez en{" "}
        <Link to="/Register">créer en un maintenant</Link>
      </p>

      <div className="leftDiceSeConnecter">
        <Dice />
      </div>
      <div className="rightDiceSeConnecter">
        <Dice />
      </div>
    </main>
  );
};

export default Body;
