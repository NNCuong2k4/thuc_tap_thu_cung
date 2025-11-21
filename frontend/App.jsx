import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center">
      <h1 className="text-2xl font-bold mt-6">🐾 Ứng dụng Quản lý Thú cưng</h1>
      <div className="flex gap-10 mt-10">
        <RegisterForm />
        <LoginForm />
      </div>
    </div>
  );
}

export default App;
