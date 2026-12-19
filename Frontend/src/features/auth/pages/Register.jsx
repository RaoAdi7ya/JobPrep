import {useState} from 'react';

import { useNavigate, Link } from 'react-router';
import { useAuth } from "../hooks/useAuth.js";

const Register = () => {

    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const {loading, handleRegister} = useAuth();

    const handleSubmit = async(e) => {
       e.preventDefault();
       const success =await handleRegister({username, email, password});
       if(success){
       navigate("/");
       }
       // Handle register logic here
    }; 

     if(loading){
        return (<main><h1>Loading...</h1></main>)
     }


  return (
    <main className="auth-screen">
      <div className="form-container">
        <div className="wordmark">Job<span>Prep</span></div>
            <h1>Create your account</h1>
            <p>Turn a job description and your experience into a focused interview practice plan.</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
            onChange = {(e) => setUsername(e.target.value)}
              required type="text"
              id="username"
              name="username"
              placeholder="Enter your username"
            />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
            onChange = {(e) => setEmail(e.target.value)}
              required type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
            onChange = {(e) => setPassword(e.target.value)}
              required type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
            />
          </div>
          <button className="button primary-button" type="submit">
            Register
          </button>
        </form>

        <p>Already have an account? <Link to={"/login"}>Login here</Link></p>
      </div>
    </main>
  );
}

export default Register
