import { useState } from 'react';
import { useCourseStore } from "../../store/courseStore";
import type { GradeLetter } from '../../store/types';

const defaultGrade: GradeLetter = 'W';

export default function CourseForm() {
  const addCourse = useCourseStore(s => s.addCourse);

  const [id, setId] = useState('');
  const [nameTH, setNameTH] = useState('');
  const [nameEN, setNameEN] = useState('');
  const [credits, setCredits] = useState<number>(3);
  const [instructor, setInstructor] = useState('');
  const [grade, setGrade] = useState<GradeLetter>(defaultGrade);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !nameTH || !nameEN || !instructor) return;
    addCourse({ id, nameTH, nameEN, credits, instructor, grade });
    setId(''); setNameTH(''); setNameEN(''); setInstructor(''); setCredits(3); setGrade(defaultGrade);
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>เพิ่มรายวิชา</h2>
      <div className="grid">
        <label>รหัสวิชา<input value={id} onChange={e=>setId(e.target.value)} required /></label>
        <label>ชื่อไทย<input value={nameTH} onChange={e=>setNameTH(e.target.value)} required /></label>
        <label>ชื่ออังกฤษ<input value={nameEN} onChange={e=>setNameEN(e.target.value)} required /></label>
        <label>หน่วยกิต
          <input type="number" min={0} step={1}
                 value={credits} onChange={e=>setCredits(+e.target.value)} required />
        </label>
        <label>อาจารย์ผู้สอน<input value={instructor} onChange={e=>setInstructor(e.target.value)} required /></label>
        <label>เกรด
          <select value={grade} onChange={e=>setGrade(e.target.value as GradeLetter)}>
            {['A','B+','B','C+','C','D+','D','F','W'].map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </label>
      </div>
      <button type="submit" className="primary">เพิ่มรายวิชา</button>
    </form>
  );
}
