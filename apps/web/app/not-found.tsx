// Not-found page: the skip link targets the main landmark below (ADR-0007 design floor).
export default function NotFound() {
  return (
    <>
      <a className="skip" href="#main">ข้ามไปยังเนื้อหา</a>
      <main id="main" tabIndex={-1} className="gate">
        <h1>ไม่พบหน้านี้</h1>
        <p>ลิงก์นี้ไม่มีในระบบ</p>
        <p><a className="button primary" href="/">กลับหน้าแรก</a></p>
      </main>
    </>
  );
}
