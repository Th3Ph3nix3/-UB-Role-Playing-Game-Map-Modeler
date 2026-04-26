import RegisterForm from "@components/Element_page/Form-Register";

const Body = function () {
  return (
    <main className="main-register">
      <h2>Welcome to Atlas !</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.
      </p>
      <div className="why-creating-account">
        <h3>Why creating an account ?</h3>
        <p>
          The goal of Atlas is to centralize your creations.
          <br />
          <br />
        </p>
        <p>Having an account allows you to :</p>
        <ul>
          <li>access your creations wherever and whenever you want.</li>
          <li>have an online version saved on our servers</li>
          <li>get help if something goes wrong !</li>
        </ul>
        <p>
          And that doesn't stop you from saving, importing and exporting your
          worlds from your computer.
        </p>
      </div>
      <RegisterForm />

      <div className="checkboxes">
        <div>
          <input type="checkbox" id="remember-me" />
          <label htmlFor="remember-me">Remember me</label>
        </div>

        <div>
          <input type="checkbox" id="privacy-police-agreement" />
          <label htmlFor="privacy-police-agreement">
            I have read and agree with the <a href="#">Privacy policy</a>.{" "}
            <span>*</span>
          </label>
        </div>

        <div>
          <input type="checkbox" id="terms-rules-agreement" />
          <label htmlFor="terms-rules-agreement">
            I have read and agree with the <a href="#">Terms of service</a> &{" "}
            <a href="#">Community Rules</a>. <span>*</span>
          </label>
        </div>
      </div>

      <p>
        <a href="/Connect">I already have an account</a> •{" "}
        <a href="#">Need help ?</a>
      </p>
    </main>
  );
};

export default Body;
