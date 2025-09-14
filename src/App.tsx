import './App.css';
import { TodoForm } from './component/todoComponent/todoForm';
import { ShowTodoList } from './component/todoComponent/showTodoList';

import CourseForm from './component/courseComponent/CourseForm';
import CourseList from './component/courseComponent/CourseList';
import CourseDrop from './component/courseComponent/CourseDrop';
import GPABox from './component/courseComponent/GPABox';
import './index.css';

export default function App() {
  return (
    <>
      <div className="container">
        <h1>ระบบการถอนรายวิชา</h1>
        <GPABox />
        <div className="grid-2">
          <CourseForm />
          <CourseDrop />
        </div>
        <CourseList />
        <footer>• เกรด F แสดงตัวอักษรสีแดง • เกรด W ไม่นับรวม GPA</footer>
      </div>

      <div className="container" style={{ marginTop: 32 }}>
        <h1>Todo</h1>
        <TodoForm />
        <ShowTodoList />
      </div>
    </>
  );
}
