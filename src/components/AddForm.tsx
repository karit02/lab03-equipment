// ฟอร์มเพิ่มอุปกรณ์
//
// CP3
//   - เขียน interface AddFormProps ที่มี onAdd: (name: string) => boolean
//   - useState เก็บชื่อที่กำลังพิมพ์
//   - <input> ใส่ทั้ง value และ onChange
//   - <form onSubmit={...}> เรียก e.preventDefault() ก่อน แล้วเรียก onAdd(name)
//     ได้ true (เพิ่มสำเร็จ) จึงล้างช่อง
//   - ปุ่มส่งฟอร์มชื่อ "เพิ่ม"
import { useState } from "react";
import type { FormEvent } from "react";

interface AddFormProps {
  onAdd: (name: string) => boolean;
}

export function AddForm({ onAdd }: AddFormProps) {
  const [name, setName] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const ok = onAdd(name);
    if (ok) {
      setName("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        ชื่ออุปกรณ์
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="เช่น แท็บเล็ต"
        />
      </label>
      <button type="submit">เพิ่ม</button>
    </form>
  );
}
// export function AddForm() {
//   return null;
// }
