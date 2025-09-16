import React from "react";
import Header from "../../component/Header";
import Footer from "../../component/Footer";

const TodoListIdPage = () => {
  return (
    <div key={todo.id}>
      <Header />

      <h1>{todo.title}</h1>
      <Link href="/todolist">TodoList 페이지 바로가기</Link>

      <Footer />
    </div>
  );
};

export default TodoListIdPage;
