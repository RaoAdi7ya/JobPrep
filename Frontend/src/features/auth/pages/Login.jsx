import { useState } from 'react'
import '../auth.form.scss'
import { useNavigate,  Link } from 'react-router'
import { useAuth } from "../hooks/useAuth.js";


const Login = () => {


    const {loading ,handleLogin} = useAuth() 
    const navigate = useNavigate()

    const [email , setEmail] = useState("")
    const [password , setPassword] = useState("")


   const handleSubmit = async (e) => {
     e.preventDefault();
     const success = await handleLogin({ email, password });
     if (success) {
       navigate("/");
     }
   };
    if(loading){
        return (<main><h1>Loading...</h1></main>)
    }

  return (
    <main className="auth-screen">
        <div className="form-container">
            <div className="wordmark">Job<span>Prep</span></div>
            <h1>Welcome back</h1>
            <p>Turn a job description and your experience into a focused interview practice plan.</p>

            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input
                    onChange = {(e) => setEmail(e.target.value)}
                    
                    required type="email" id="email" name="email" placeholder="Enter your email" />

                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input
                    onChange = {(e) => setPassword(e.target.value)}
                    
                    required type="password" id="password" name="password" placeholder="Enter your password" />
                </div>
                <button className="button primary-button" type="submit">Login</button>
            </form>

            <p>Don't have an account? <Link to={"/register"}>Register here</Link></p>
        </div>

    </main>
  )
}

export default Login
