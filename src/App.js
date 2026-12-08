import logo from "./logo.svg";
import "./App.css";
import Product from "./products";
import UIValidation from "./uiComponents";

function App() {
  return (
    <>
      <div className="login-form">
        <input name="user-name" id="user-name" placeholder="user-name" />
      </div>
      <div className="login">
        <input name="user-name" id="user-name" placeholder="user-name" />
      </div>

      <button>4</button>
      <button>3</button>
      <button>1</button>
      <br />
      <select id="country">
        <option value="">Select Country</option>
        <option value="india">India</option>
        <option value="usa">USA</option>
        <option value="uk">UK</option>
      </select>

      <input type="checkbox" checked id="remember" />
      <label for="remember">Remember Me</label>
      <br />

      {/* */}
      <br />
      <button onclick="alert('Login Successful')">Login</button>
      <button>click</button>
      <Product />
      <UIValidation />
    </>
  );
}

export default App;
