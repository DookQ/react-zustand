import { useCourseStore } from "../../store/courseStore";
import DropButton from './DropButton';

export default function CourseList() {
  const enrolled = useCourseStore(s => s.enrolled);

  if (enrolled.length === 0) {
    return <div className="card"><em>ยังไม่มีรายวิชาในภาคเรียนนี้</em></div>;
  }

  return (
    <div className="card">
      <h2>รายวิชาที่ลงทะเบียน</h2>
      <table className="table">
        <thead>
          <tr>
            <th>รหัส</th><th>ชื่อ(ไทย)</th><th>ชื่อ(อังกฤษ)</th>
            <th>หน่วยกิต</th><th>อาจารย์</th><th>เกรด</th><th></th>
          </tr>
        </thead>
        <tbody>
          {enrolled.map(c => (
            <tr key={c.id} className={c.grade === 'F' ? 'grade-f' : ''}>
              <td>{c.id}</td>
              <td>{c.nameTH}</td>
              <td>{c.nameEN}</td>
              <td>{c.credits}</td>
              <td>{c.instructor}</td>
              <td>{c.grade}</td>
              <td><DropButton courseId={c.id} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
