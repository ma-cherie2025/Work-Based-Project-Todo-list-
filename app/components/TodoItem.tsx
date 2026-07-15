type TodoItemProps = {
  title: string;
  completed: boolean;
};

export default function TodoItem({ title, completed }: TodoItemProps) {
  return (
    <li className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white px-4 py-3 shadow-sm">
      <input
        type="checkbox"
        checked={completed}
        readOnly
        className="h-4 w-4 rounded border-zinc-300"
      />
      <span className={completed ? "text-zinc-500 line-through" : "text-zinc-800"}>
        {title}
      </span>
    </li>
  );
}
