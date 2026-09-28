from pathlib import Path
from docx import Document
from docx.enum.text import WD_BREAK
from zipfile import ZipFile

source = Path(r'C:/Users/DUC/Downloads/Ho_so_du_an_Tran_Van_Duc.docx')
target = Path('output/Ho_so_du_an_Tran_Van_Duc_cap_nhat.docx')
doc = Document(source)
original = [p.text for p in doc.paragraphs]
anchor = next(p for p in doc.paragraphs if p.text == '2 Phát triển website và backend')
anchor.insert_paragraph_before('Quy trình tiếp nhận và khám bệnh', 'Heading 1')
anchor.insert_paragraph_before('1 Quy trình bệnh nhân đặt lịch trước', 'Heading 2')
anchor.insert_paragraph_before('Bệnh nhân đăng ký hoặc đăng nhập trên website hoặc ứng dụng di động, lựa chọn dịch vụ, bác sĩ và thời gian khám, sau đó xác nhận đặt lịch. Khi đến phòng khám, lễ tân kiểm tra lịch hẹn, thực hiện check in và chuyển bệnh nhân đến bác sĩ. Bác sĩ tiến hành khám, chỉ định dịch vụ kỹ thuật nếu cần, ghi nhận kết quả, kê đơn thuốc và hẹn tái khám. Cuối cùng, bệnh nhân thanh toán, nhận hóa đơn và nhận thuốc nếu có. Thông tin khám được lưu vào hệ thống để phục vụ tra cứu và theo dõi điều trị.', 'Normal')
anchor.insert_paragraph_before('2 Quy trình bệnh nhân đến khám trực tiếp', 'Heading 2')
anchor.insert_paragraph_before('Bệnh nhân đến phòng khám và cung cấp thông tin cho lễ tân. Lễ tân tìm kiếm hồ sơ đã có hoặc tạo hồ sơ mới, đăng ký tiếp đón và sắp xếp bệnh nhân vào khám. Bác sĩ tiến hành khám, chỉ định dịch vụ kỹ thuật nếu cần, ghi nhận kết quả, kê đơn thuốc và hẹn tái khám. Sau đó, bệnh nhân thanh toán, nhận hóa đơn và nhận thuốc nếu có. Toàn bộ thông tin khám được lưu vào hệ thống để phục vụ tra cứu và những lần khám tiếp theo.', 'Normal')
anchor.insert_paragraph_before().add_run().add_break(WD_BREAK.PAGE)
target.parent.mkdir(exist_ok=True)
doc.save(target)
check = Document(target)
it = iter(p.text for p in check.paragraphs)
assert all(any(s == t for s in it) for t in original)
assert len(check.tables) == len(doc.tables)
with ZipFile(target) as z: assert z.testzip() is None
print(str(target.resolve()))
print('Verified original paragraphs preserved in order and both workflows inserted.')
