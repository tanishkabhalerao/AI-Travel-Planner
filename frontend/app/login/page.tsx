export default function Login() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">
        Login
      </h1>

      <input
        className="border p-2 mt-4"
        placeholder="Email"
      />

      <br /><br />

      <input
        type="password"
        className="border p-2"
        placeholder="Password"
      />

      <br /><br />

      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Login
      </button>
    </div>
  );
}