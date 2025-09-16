"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../component/Header";
import Footer from "../../component/Footer";

const TodoListPage = () => {
  const [todos, setTodos] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("http://localhost:4000/todos");
      const data = await res.json();

      setTodos(data);
    };

    fetchData();
  }, []);

  const handleToggleIsCompleted = async (todo) => {
    try {
      await fetch(`http://localhost:4000/todos/${todo.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          isCompleted: !todo.isCompleted,
        }),
      });

      setTodos((prev) => {
        return prev.map((t) => {
          if (t.id === todo.id) {
            return {
              ...t,
              isCompleted: !t.isCompleted,
            };
          } else {
            return t;
          }
        });
      });
    } catch (error) {
      console.error("PATCH ERROR", error);
    }
  };

  const handleDelete = async (todoId) => {
    try {
      await fetch(`http://localhost:4000/todos/${todoId}`, {
        method: "DELETE",
      });

      setTodos((prev) => {
        return prev.filter((t) => {
          return t.id !== todoId;
        });
      });
    } catch (error) {
      console.error("삭제 ERROR", error);
    }
  };

  const handleMovePage = (todoId) => {
    router.push(`/todolist/${todoId}`);
  };

  return (
    <div>
      <Header />

      <h1>ToDo List</h1>
      {todos.map((todo) => {
        return (
          <div key={todo.id}>
            <span
              className="cursor-pointer"
              onClick={() => handleMovePage(todo.id)}
            >
              {todo.title}
            </span>
            <button
              className="border p-2 rounded-md"
              onClick={() => handleToggleIsCompleted(todo)}
            >
              {todo.isCompleted === true ? "취소" : "완료"}
            </button>
            <button
              className="border p-2 rounded-md"
              onClick={() => handleDelete(todo.id)}
            >
              삭제
            </button>
          </div>
        );
      })}

      <Footer />
    </div>
  );
};

export default TodoListPage;
