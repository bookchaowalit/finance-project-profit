# SPEC-001 กำไรต่อโปรเจกต์

เกณฑ์รับงานของสิ่งที่ใช้อยู่จริง เขียนย้อนหลัง 2026-12-31 จาก `PRODUCT.md` และการทดสอบที่มี ไม่ได้เพิ่มความต้องการใหม่

เว็บและ API แยกกัน ยังไม่เปิดใช้งาน

## เกณฑ์รับงาน (acceptance criteria)

| ข้อ | ต้องเป็นจริง | พิสูจน์ด้วย |
|---|---|---|
| AC-01 | แต่ละ workspace เห็นเฉพาะของตัวเอง | `apps/api/tests/test_api.py`: "test_workspace_creator_is_owner_and_listing_is_scoped" |
| AC-02 | คนนอกเดาไม่ได้ว่ารหัสไหนมีจริง | `apps/api/tests/test_isolation.py`: "test_non_member_response_matches_nonexistent_ids" |
| AC-03 | ไม่มีหรือมี token ผิดถูกปฏิเสธ | `apps/api/tests/test_auth.py`: "test_missing_or_malformed_authorization_rejected" |
| AC-04 | ตั้งค่าการเข้าระบบไม่ครบต้องไม่เปิดให้ใช้ | `apps/api/tests/test_auth.py`: "test_missing_auth_config_fails_closed" |
| AC-05 | ทุกการสร้างต้องมีกุญแจกันซ้ำ | `apps/api/tests/test_api.py`: "test_idempotency_key_required_on_all_creates" |
| AC-06 | ส่งซ้ำไม่ทำให้รายการที่ลบแล้วกลับมา | `apps/api/tests/test_api.py`: "test_replay_does_not_resurrect_deleted_entry" |
| AC-07 | ไม่มีเวลาหรือรายได้ แสดงว่าไม่มี ไม่ใช่ศูนย์ | `apps/api/tests/test_money.py`: "test_no_time_and_zero_revenue_are_null_not_zero" |
| AC-08 | ตัวเลขใหญ่ไม่เพี้ยน | `apps/api/tests/test_money.py`: "test_huge_integers_exact" |
| AC-09 | ข้อความผิดพลาดไม่สะท้อนข้อมูลที่ผู้ใช้ส่ง | `apps/api/tests/test_auth.py`: "test_errors_do_not_echo_input" |

## นอกขอบเขต

การเปิดใช้งานจริง ซึ่งต้องให้เจ้าของอนุมัติผู้ให้บริการก่อน
