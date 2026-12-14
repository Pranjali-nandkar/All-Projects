import { Link } from 'react-router-dom';
export default function UserLogin() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Student Login</h2>
      <form className="flex flex-col gap-4 w-80">
        <input className="border p-2 rounded" type="email" placeholder="Email" />
        <input className="border p-2 rounded" type="password" placeholder="Password" />
        <button className="bg-blue-500 text-white p-2 rounded">Login</button>
        <Link to="/user/register" className="text-blue-500 text-center">Register as Student</Link>
      </form>
    </div>
  );
}