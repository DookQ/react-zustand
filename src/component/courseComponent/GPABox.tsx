import { useCourseStore } from "../../store/courseStore";

export default function GPABox() {
  const gpa = useCourseStore(s => s.gpa());
  const enrolled = useCourseStore(s => s.enrolled);
  const credits = enrolled
    .filter(c => c.grade !== 'W')
    .reduce((sum, c) => sum + c.credits, 0);

  return (
    <div className="card gpa">
      <div>รวมหน่วยกิตที่นับ GPA: <strong>{credits}</strong></div>
      <div>GPA ปัจจุบัน: <strong>{gpa.toFixed(2)}</strong></div>
    </div>
  );
}
