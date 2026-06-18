function Login() {
  return (
    <div className="page">
      <form className="login-form">
        <h1>Login</h1>
        <label>
          Email
          <input type="email" placeholder="Enter your email" />
        </label>
        <label>
          Password
          <input type="password" placeholder="Enter your password" />
        </label>
        <button type="button">Login</button>
      </form>
    </div>
  );
}

export default Login;
