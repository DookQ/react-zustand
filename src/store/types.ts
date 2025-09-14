export type GradeLetter = 'A'|'B+'|'B'|'C+'|'C'|'D+'|'D'|'F'|'W';

export interface Course {
  id: string;                // รหัสวิชา (unique)
  nameTH: string;            // ชื่อวิชา(ไทย)
  nameEN: string;            // ชื่อวิชา(อังกฤษ)
  credits: number;           // หน่วยกิต
  instructor: string;        // อาจารย์ผู้สอน
  grade: GradeLetter;        // เกรด (W ไม่นับ GPA)
}
