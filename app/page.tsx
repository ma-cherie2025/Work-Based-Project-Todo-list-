import TodoItem from "./components/TodoItem";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-8">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-sm">
        <h1 className="mb-4 text-2xl font-semibold text-zinc-900">Todo List</h1>
        <ul className="flex flex-col gap-3">
          <TodoItem title="Write project plan" completed={false} />
          <TodoItem title="Review component props" completed={true} />
        </ul>
      </div>
    </main>
  );
}
