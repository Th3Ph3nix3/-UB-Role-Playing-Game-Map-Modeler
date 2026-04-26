import LoginForm from "./Form-Connect";

const Body = function () {
  return (
    <main className="main-connect">
      <h2>Welcome back!</h2>
      <LoginForm />

      <div className="checkboxes">
        <input type="checkbox" id="remember-me" />
        <label htmlFor="remember-me">Remember me</label>
      </div>

      <p>
        <a href="/Register">Create an account</a> •{" "}
        <a href="#">Forgot password ?</a> • <a href="#">Need help ?</a>
      </p>
    </main>
  );
};

export default Body;
