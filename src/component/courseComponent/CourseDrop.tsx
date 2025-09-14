import { useCourseStore } from "../../store/courseStore";

export default function CourseDrop() {
  const dropped = useCourseStore(s => s.dropped);
  const restore = useCourseStore(s => s.restoreCourse);

  return (
    <div className="card">
      <h2>รายวิชาที่ถอน</h2>
      {dropped.length === 0 ? (
        <div><em>ยังไม่มีวิชาที่ถอน</em></div>
      ) : (
        <ul className="list">
          {dropped.map(c => (
            <li key={c.id}>
              <div>
                <strong>{c.id}</strong> — {c.nameTH} ({c.credits} หน่วยกิต) · เกรดเดิม: {c.grade}
              </div>
              <button onClick={() => restore(c.id)}>นำกลับ</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
