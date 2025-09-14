import { useCourseStore } from "../../store/courseStore";

export default function DropButton({ courseId }: { courseId: string }) {
  const dropCourse = useCourseStore(s => s.dropCourse);
  return (
    <button className="danger" onClick={() => dropCourse(courseId)}>
      ถอนรายวิชา
    </button>
  );
}
