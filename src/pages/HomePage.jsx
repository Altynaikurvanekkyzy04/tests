import Navbar from "../components/Navbar";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <div className="container mt-5 text-center">
        <h1>Привет 👋</h1>
        <h3 className="text-muted">
          Добро пожаловать в платформу тестирования!
          <br /> Проверь свои знания!
        </h3>
      </div>
    </>
  );
}
