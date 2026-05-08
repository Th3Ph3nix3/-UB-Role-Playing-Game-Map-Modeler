import LoginForm from "./Form-Connect";

const Body = function () {
  return (
    <main className="main-connect">
      <h2>Welcome back!</h2>
      <LoginForm />

      <p>
        <a href="/Register">Create an account</a> •{" "}
        <a href="#">Forgot password ?</a> • <a href="/Help">Need help ?</a>
      </p>
    </main>
  );
};

export default Body;
