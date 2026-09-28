from pathlib import Path
from docx import Document
from docx.shared import Cm, Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

OUT = Path('output')
OUT.mkdir(exist_ok=True)
doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21), Cm(29.7)
sec.top_margin = sec.bottom_margin = Cm(1.8)
sec.left_margin = sec.right_margin = Cm(2)
for name in ['Normal', 'Title', 'Subtitle', 'Heading 1', 'Heading 2', 'List Bullet']:
    s = doc.styles[name]
    s.font.name = 'Arial'
    s.font.color.rgb = RGBColor(0,0,0)
    s.font.size = Pt(10.5)
    s.paragraph_format.space_after = Pt(6)
    s.paragraph_format.line_spacing = 1.13
doc.styles['Title'].font.size = Pt(23)
doc.styles['Heading 1'].font.size = Pt(17)
doc.styles['Heading 2'].font.size = Pt(12)
doc.styles['Heading 1'].paragraph_format.space_before = Pt(7)
doc.styles['Heading 2'].paragraph_format.space_before = Pt(8)
doc.core_properties.author = 'Trần Văn Đức'
doc.core_properties.title = 'Hồ sơ dự án quản lý phòng khám'
doc.core_properties.subject = 'Mô tả công nghệ và năng lực phát triển phần mềm'

def p(t): doc.add_paragraph(t)
def h(t): doc.add_heading(t,2)
def b(t): doc.add_paragraph(t,'List Bullet')
def page(t):
    doc.add_page_break()
    doc.add_heading(t,1)
def table(rows, widths):
    t=doc.add_table(rows=0, cols=len(widths)); t.autofit=False
    for col,w in zip(t.columns,widths): col.width=Cm(w)
    for i,row in enumerate(rows):
        cells=t.add_row().cells
        for c,txt,w in zip(cells,row,widths):
            c.width=Cm(w); c.text=txt
            pr=c._tc.get_or_add_tcPr()
            borders=OxmlElement('w:tcBorders')
            for edge in ['top','left','bottom','right']:
                e=OxmlElement('w:'+edge); e.set(qn('w:val'),'single'); e.set(qn('w:sz'),'4'); e.set(qn('w:color'),'D9D9D9'); borders.append(e)
            pr.append(borders)
            mar=OxmlElement('w:tcMar')
            for edge in ['top','left','bottom','right']:
                e=OxmlElement('w:'+edge); e.set(qn('w:w'),'85'); e.set(qn('w:type'),'dxa'); mar.append(e)
            pr.append(mar)
            shade=OxmlElement('w:shd'); shade.set(qn('w:fill'),'E9EFF5' if i==0 else 'FFFFFF'); pr.append(shade)
            for para in c.paragraphs:
                para.paragraph_format.space_after=Pt(2)
                for r in para.runs: r.font.size=Pt(9.5); r.bold=(i==0)
        trpr=t.rows[-1]._tr.get_or_add_trPr()
        trpr.append(OxmlElement('w:cantSplit'))
        if i==0: trpr.append(OxmlElement('w:tblHeader'))

doc.add_paragraph('Hồ sơ dự án\nquản lý phòng khám','Title')
doc.add_paragraph('TRẦN VĂN ĐỨC  |  KỸ THUẬT PHẦN MỀM','Subtitle')
p('Đồ án tốt nghiệp tại Trường Đại học Thủy Lợi năm 2026')
h('Tổng quan dự án')
p('Xây dựng hệ thống quản lý phòng khám kết hợp website và ứng dụng di động đặt lịch trực tuyến. Website phục vụ hoạt động quản lý và khám chữa bệnh; ứng dụng Flutter giúp bệnh nhân đặt lịch, theo dõi thông tin khám và trao đổi với phòng khám. Hai giao diện sử dụng chung backend Laravel và cơ sở dữ liệu MySQL.')
p('Điểm nổi bật của dự án là kết nối một quy trình nghiệp vụ xuyên suốt: đặt lịch, tiếp đón, khám bệnh, chỉ định dịch vụ, kê đơn và thanh toán. Phạm vi còn bao gồm kho thuốc, nhân sự, lịch làm việc và báo cáo thống kê.')
h('Bộ công nghệ chính')
table([
 ['Thành phần','Công nghệ','Vai trò trong dự án'],
 ['Website','ReactJS, JavaScript','Giao diện quản lý và đặt lịch trực tuyến'],
 ['Giao diện và biểu đồ','Ant Design, Bootstrap, Tailwind CSS, Recharts','Biểu mẫu, bảng dữ liệu, bố cục và thống kê'],
 ['Backend','PHP, Laravel, Eloquent ORM','API, nghiệp vụ và truy vấn dữ liệu'],
 ['Dữ liệu','MySQL','Lưu trữ dữ liệu quan hệ tập trung'],
 ['Mobile','Flutter, Dart, Dio, HTTP','Ứng dụng di động kết nối API'],
 ['Xác thực','Laravel Sanctum, Middleware','Xác thực token và kiểm soát quyền'],
 ['Realtime và AI','Reverb, Echo, Gemini qua OpenRouter','Chat trên web và phân tích triệu chứng'],
], [3.1,6.1,7.8])
h('Năng lực được thể hiện')
p('Phân tích nghiệp vụ; thiết kế dữ liệu quan hệ; xây dựng RESTful API; phát triển giao diện web và mobile; xác thực và phân quyền; tích hợp sự kiện realtime và API bên ngoài. Bộ công nghệ phù hợp để giới thiệu kinh nghiệm phát triển Fullstack có thêm phần Mobile.')

page('1 Phân tích hệ thống và nghiệp vụ')
p('Báo cáo đồ án trình bày khảo sát bài toán phòng khám, yêu cầu chức năng, đặc tả use case, sơ đồ hoạt động, sơ đồ tuần tự, biểu đồ lớp và thiết kế cơ sở dữ liệu. Đây là phần thể hiện khả năng chuyển yêu cầu nghiệp vụ thành cấu trúc phần mềm.')
h('Quy trình khám chữa bệnh')
b('Đặt lịch: bệnh nhân chọn dịch vụ, bác sĩ và thời gian khám; theo dõi hoặc thay đổi lịch hẹn qua giao diện dành cho bệnh nhân.')
b('Tiếp đón: nhân viên kiểm tra lịch hẹn, check in bệnh nhân và tạo thông tin tiếp đón để chuyển sang quá trình khám.')
b('Khám bệnh: bác sĩ tiếp nhận, ghi nhận thông tin khám, kết luận, kê đơn hoặc yêu cầu thực hiện các dịch vụ kỹ thuật.')
b('Chỉ định và tái khám: quản lý dịch vụ được chỉ định; ghi nhận kết quả thực hiện và tạo lịch tái khám khi cần. Nghiệp vụ nha khoa có lựa chọn vị trí răng hoặc hàm.')
b('Thanh toán: lập hóa đơn và ghi nhận phương thức thanh toán. Báo cáo mô tả tiền mặt, chuyển khoản và kết hợp hai hình thức; hỗ trợ in hóa đơn sau thanh toán.')
h('Các nhóm chức năng hỗ trợ vận hành')
b('Thuốc và vật tư: quản lý danh mục, đơn thuốc, lịch sử kho và vật tư phục vụ điều trị; có nghiệp vụ bán thuốc lẻ.')
b('Nhân sự: quản lý thông tin nhân viên, phân công lịch làm việc, check in và check out, theo dõi thời gian làm việc.')
b('Tài chính: quản lý hóa đơn, ví tiền, giao dịch quỹ, ca thu ngân và phiếu thu chi theo các module trong mã nguồn.')
b('Thống kê: tổng hợp thông tin hoạt động và trình bày dữ liệu trên màn hình báo cáo bằng biểu đồ.')
h('Giá trị kỹ thuật của phạm vi nghiệp vụ')
p('Các chức năng có quan hệ dữ liệu với nhau: một bệnh nhân có thể có nhiều lịch hẹn và lần khám; mỗi lần khám có thể phát sinh chỉ định, đơn thuốc và hóa đơn. Việc tổ chức các quan hệ này thể hiện khả năng xử lý một hệ thống quản lý có nhiều bước và nhiều nhóm người dùng.')

page('2 Phát triển website và backend')
h('ReactJS và tổ chức giao diện')
p('Website sử dụng JavaScript và ReactJS, chia giao diện thành các trang nghiệp vụ và component. Các thành phần dùng lại như bảng, nút và hộp thoại giúp tổ chức giao diện nhất quán. React Router đảm nhiệm việc điều hướng giữa các màn hình.')
p('Ant Design cung cấp Form, Input, Select, Table, Modal và các thành phần nhập liệu. Bootstrap và Tailwind CSS hỗ trợ định dạng giao diện. Recharts được sử dụng trong màn hình thống kê để biểu diễn dữ liệu bằng biểu đồ.')
h('Kết nối giao diện với API')
p('Lớp dịch vụ trên web sử dụng Fetch API để gửi yêu cầu HTTP đến Laravel. Hàm dùng chung bổ sung Bearer token, xử lý dữ liệu JSON hoặc FormData và đọc phản hồi từ máy chủ. Cách tổ chức này giúp các trang nghiệp vụ tái sử dụng logic giao tiếp API.')
h('Laravel và RESTful API')
p('Backend tổ chức các endpoint trong routes/api.php, chuyển yêu cầu đến Controller và làm việc với dữ liệu thông qua Model. API phục vụ các nhóm nghiệp vụ như bệnh nhân, đặt lịch, tiếp đón, khám bệnh, hóa đơn, thuốc, nhân sự và chat.')
p('Các phương thức GET, POST, PUT và DELETE được dùng theo thao tác đọc, tạo, cập nhật và xóa. Laravel hỗ trợ kiểm tra dữ liệu đầu vào, trả phản hồi JSON và áp dụng Middleware trước khi xử lý nghiệp vụ.')
h('MySQL và Eloquent ORM')
p('MySQL lưu trữ dữ liệu tập trung. Eloquent ORM ánh xạ các bảng sang Model như BenhNhan, DatLich, KhamBenh, DonThuoc, HoaDon và TaiKhoan; khai báo quan hệ để truy xuất dữ liệu liên quan. Thiết kế cơ sở dữ liệu trong báo cáo bổ sung góc nhìn về cấu trúc bảng và các thực thể nghiệp vụ.')
h('Xác thực và phân quyền')
p('Laravel Sanctum bảo vệ các API yêu cầu đăng nhập. Middleware CheckPermission đọc các quyền gắn với vai trò của tài khoản và so sánh với quyền được phép trên từng nhóm route. Các nhóm quyền xuất hiện trong code gồm admin, bác sĩ, lễ tân, dược sĩ, thu ngân và bệnh nhân.')
p('Middleware trả mã 401 khi chưa xác thực và 403 khi không đủ quyền. Đây là ví dụ cụ thể để trình bày khả năng kiểm soát truy cập tại backend, bên cạnh việc tổ chức giao diện theo người dùng.')

page('3 Mobile và các tích hợp nổi bật')
h('Ứng dụng Flutter dành cho bệnh nhân')
p('Ứng dụng được viết bằng Dart và Flutter. Các màn hình trong mã nguồn bao gồm đăng nhập, đăng ký, hồ sơ cá nhân, danh sách dịch vụ, đặt lịch, thay đổi lịch, lịch sử khám, hóa đơn, ví tiền và chat.')
p('Dio và thư viện HTTP thực hiện yêu cầu đến backend. SharedPreferences lưu dữ liệu cục bộ phục vụ ứng dụng, bao gồm thông tin sử dụng trong phiên đăng nhập. Website và mobile cùng trao đổi dữ liệu với backend, giúp tập trung logic nghiệp vụ và nguồn dữ liệu.')
h('Chat trên web bằng WebSocket')
p('Backend định nghĩa sự kiện MessageSent và phát dữ liệu trên kênh riêng gắn với người nhận. Laravel Reverb đảm nhiệm kết nối WebSocket; Laravel Echo cùng Pusher JS ở phía web nhận sự kiện để cập nhật hội thoại.')
p('Pusher JS là thư viện client được dùng để kết nối Reverb trong cấu hình hiện tại. Luồng này thể hiện kỹ năng phát sự kiện, nhận dữ liệu bất đồng bộ và tổ chức kênh chat riêng.')
h('Cơ chế cập nhật chat trên mobile')
p('Màn hình chat Flutter hiện sử dụng Timer.periodic để cập nhật tin nhắn mỗi 3 giây. Khi giới thiệu dự án, có thể mô tả chat realtime bằng WebSocket ở web và cập nhật định kỳ ở mobile. Chuyển mobile sang WebSocket là một hướng hoàn thiện phù hợp.')
h('Tích hợp API phân tích triệu chứng')
p('AIController nhận yêu cầu phân tích, kiểm tra dữ liệu và gọi OpenRouter với mô hình google/gemini-2.5-flash. Giao diện AISymptom tiếp nhận tương tác của người dùng. Năng lực thể hiện là tích hợp dịch vụ AI vào ứng dụng và xử lý luồng yêu cầu giữa frontend, backend và nhà cung cấp API.')
p('Cách gọi tên phù hợp trong hồ sơ là tích hợp AI API hỗ trợ phân tích triệu chứng. Phần này không thể hiện việc tự huấn luyện mô hình hoặc đánh giá độ chính xác chẩn đoán.')
h('Thứ tự ưu tiên khi giới thiệu dự án')
b('Ưu tiên 1: kiến trúc web và mobile dùng chung API cùng quy trình nghiệp vụ liên kết.')
b('Ưu tiên 2: xác thực token, kiểm soát quyền tại backend và thiết kế dữ liệu quan hệ.')
b('Ưu tiên 3: chat WebSocket, biểu đồ thống kê và tích hợp AI API.')

page('4 Nội dung dùng cho CV và phỏng vấn')
h('Mẫu mô tả dự án trong CV')
p('Hệ thống quản lý phòng khám kết hợp website và ứng dụng di động đặt lịch trực tuyến | Đồ án tốt nghiệp | 2026')
p('Công nghệ: ReactJS, Laravel, Flutter, MySQL, Ant Design, Tailwind CSS, Laravel Sanctum, Laravel Reverb, Recharts.')
b('Phát triển website ReactJS và ứng dụng Flutter sử dụng chung RESTful API Laravel và cơ sở dữ liệu MySQL.')
b('Xây dựng quy trình đặt lịch, tiếp đón, khám bệnh, chỉ định dịch vụ, kê đơn và thanh toán; bổ sung các module kho thuốc và quản lý nhân sự.')
b('Triển khai xác thực bằng Laravel Sanctum và kiểm soát quyền truy cập API theo vai trò thông qua Middleware.')
b('Tích hợp chat WebSocket trên web bằng Laravel Reverb và Echo; hiển thị dữ liệu thống kê bằng Recharts.')
b('Tích hợp API Gemini qua OpenRouter cho chức năng hỗ trợ phân tích triệu chứng.')
h('Mẫu giới thiệu ngắn khi phỏng vấn')
p('“Đồ án của em là hệ thống quản lý phòng khám gồm website React và ứng dụng Flutter cho bệnh nhân. Hai phần dùng chung backend Laravel và MySQL. Điểm em muốn nhấn mạnh là quy trình từ đặt lịch đến tiếp đón, khám, kê đơn và thanh toán được kết nối với nhau. Hệ thống có xác thực bằng Sanctum, phân quyền tại API và chat WebSocket trên web. Em cũng tích hợp API AI để hỗ trợ phân tích triệu chứng.”')
h('Các nội dung nên chuẩn bị để trao đổi sâu')
b('Theo dõi một yêu cầu đặt lịch từ giao diện qua API đến database; giải thích các bước kiểm tra và phản hồi lỗi.')
b('Phân biệt xác thực và phân quyền; giải thích token, middleware và trường hợp trả lỗi 401 hoặc 403.')
b('Trình bày quan hệ giữa bệnh nhân, lần khám, đơn thuốc và hóa đơn; chỉ ra cách các Model truy cập dữ liệu liên quan.')
b('Mô tả sự khác nhau giữa WebSocket ở web và polling ở mobile; giải thích kênh riêng của người nhận tin nhắn.')
h('Hướng hoàn thiện tiếp theo')
p('Các hướng trong báo cáo gồm 2FA, nhắc lịch qua thông báo đẩy, xác nhận SMS, hóa đơn điện tử và tích hợp thanh toán thẻ. Có thể dùng các nội dung này để trao đổi về kế hoạch phát triển sản phẩm. Phần AI và biểu đồ đã có mã nguồn nên cần cập nhật lại trạng thái tương ứng trong báo cáo đồ án.')

footer=sec.footer.paragraphs[0]
footer.alignment=2
r=footer.add_run('Trần Văn Đức  |  '); r.font.size=Pt(9)
f=OxmlElement('w:fldSimple'); f.set(qn('w:instr'),'PAGE'); footer._p.append(f)
path=OUT/'Ho_so_du_an_Tran_Van_Duc.docx'
doc.save(path)
print(path.resolve())
