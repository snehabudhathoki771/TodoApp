import { useState } from "react";
import { useAuth } from "./components/AuthContext";
import Login from "./components/Login";
import Signup from "./components/Signup";
import TodoList from "./components/TodoList";

export default function App() {
  const { user, login } = useAuth();
  const [isSignup, setIsSignup] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        {isSignup ? (
          <>
            <Signup onSignup={login} />
            <p className="mt-2 text-sm">
              Already have an account?{" "}
              <button
                className="text-blue-400 underline"
                onClick={() => setIsSignup(false)}
              >
                Login
              </button>
            </p>
          </>
        ) : (
          <>
            <Login onLogin={login} />
            <p className="mt-2 text-sm">
              Don't have an account?{" "}
              <button
                className="text-blue-400 underline"
                onClick={() => setIsSignup(true)}
              >
                Sign up
              </button>
            </p>
          </>
        )}
      </div>
    );
  }

  return <TodoList />;
}
