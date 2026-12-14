import { Link } from 'react-router-dom';
export default function UserRegister() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Student Registration</h2>
      <form className="flex flex-col gap-4 w-80">
        <input className="border p-2 rounded" type="text" placeholder="Name" />
        <input className="border p-2 rounded" type="text" placeholder="Roll No" />
        <input className="border p-2 rounded" type="email" placeholder="Email" />
        <input className="border p-2 rounded" type="password" placeholder="Password" />
        <input className="border p-2 rounded" type="text" placeholder="Phone No" />
        <button className="bg-blue-500 text-white p-2 rounded">Register</button>
        <Link to="/user/login" className="text-blue-500 text-center">Already have an account? Login</Link>
      </form>
    </div>
  );
}