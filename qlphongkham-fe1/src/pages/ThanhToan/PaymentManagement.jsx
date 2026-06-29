import React, {
  useState,
  useRef,
  useEffect
} from 'react';

import {
  getAll,
  create
} from '../../services/api';

import {
  Table,
  Button,
  Input,
  Card,
  Typography,
  Space,
  Modal,
  message,
  InputNumber,
  Radio
} from 'antd';

import {
  SearchOutlined,
  PrinterOutlined,
  CreditCardOutlined,
  CheckCircleOutlined,
  QrcodeOutlined
} from '@ant-design/icons';

import { useReactToPrint } from 'react-to-print';

import { InvoiceTemplate } from './InvoiceTemplate';

const { Title } = Typography;

const BANK_ID = "mbbank";

const ACCOUNT_NUMBER = "0947137362";

const ACCOUNT_NAME = "TRAN VAN DUC";

const PaymentManagement = () => {

  const [loading, setLoading] =
    useState(false);

  const [invoices, setInvoices] =
    useState([]);

  const [quy, setQuy] =
    useState(null);

  const [giaoDichQuy, setGiaoDichQuy] =
    useState([]);

  const [caLamViec, setCaLamViec] =
    useState(null);

  const [searchText, setSearchText] =
    useState('');

  const [showModal, setShowModal] =
    useState(false);

  const [selectedInvoice, setSelectedInvoice] =
    useState(null);

  /**
   * ==========================================
   * PAYMENT
   * ==========================================
   */

  const [phuongThuc, setPhuongThuc] =
    useState('tien_mat');

  const [tienKhachDua, setTienKhachDua] =
    useState(0);

  const [tienChuyenKhoan, setTienChuyenKhoan] =
    useState(0);

  const [tienThuaTraKhach, setTienThuaTraKhach] =
    useState(0);

  const [qrUrl, setQrUrl] =
    useState('');

  /**
   * ==========================================
   * PRINT
   * ==========================================
   */

  const componentRef = useRef();

  const handlePrint = useReactToPrint({

    contentRef: componentRef,

    documentTitle:
      `HoaDon_${selectedInvoice?.kham_benh_id}`
  });

  /**
   * ==========================================
   * FETCH
   * ==========================================
   */

  const fetchInvoices = async () => {

    setLoading(true);

    try {

      const res =
        await getAll('hoa-don');

      console.log(
        "DANH SÁCH:",
        res
      );

      if (Array.isArray(res)) {

        setInvoices(res);
      }

    } catch (err) {

      console.log(err);

      message.error(
        "Không tải được dữ liệu!"
      );

    } finally {

      setLoading(false);
    }
  };

  const fetchFundData = async () => {

    try {

      const [quyRes, caRes, giaoDichRes] = await Promise.all([
        getAll('/quy'),
        getAll('/ca-dang-mo'),
        getAll('/giao-dich-quy')
      ]);

      setQuy(
        Array.isArray(quyRes)
          ? quyRes[0]
          : (quyRes?.data || quyRes || null)
      );

      setCaLamViec(
        Array.isArray(caRes)
          ? caRes[0]
          : (caRes?.data || caRes || null)
      );

      setGiaoDichQuy(
        Array.isArray(giaoDichRes)
          ? giaoDichRes
          : (giaoDichRes?.data || [])
      );

    } catch (err) {
      console.log('Không tải được thông tin quỹ:', err);
    }
  };

  useEffect(() => {

    fetchInvoices();
    fetchFundData();

  }, []);

  /**
   * ==========================================
   * CHECK PAID
   * ==========================================
   */

  const checkPaid = (record) => {

    return (
      record?.hoa_don
      &&
      record?.hoa_don?.trang_thai
      === 'da_thanh_toan'
    );
  };

  /**
   * ==========================================
   * OPEN PAYMENT
   * ==========================================
   */

  const handleOpenPayment = async (
    record
  ) => {

    const paid =
      checkPaid(record);

    if (paid) {

      message.warning(
        "Hóa đơn đã thanh toán!"
      );

      return;
    }

    console.log(
      "RECORD:",
      record
    );

    const id =
      record.kham_benh_id;

    if (!id) {

      message.error(
        "Không tìm thấy mã khám!"
      );

      return;
    }

    try {

      const res =
        await getAll(
          `hoa-don/${id}`
        );

      console.log(
        "CHI TIẾT:",
        res
      );

      if (res) {

        const listChiTiet = [

          ...(res.dich_vu || []),

          ...(res.thuoc || [])
        ];

        setSelectedInvoice({

          ...record,

          ...res,

          chi_tiet:
            listChiTiet,

          tong_tien:
            res.tong_tien || 0
        });

        setTienKhachDua(
          res.tong_tien || 0
        );

        setTienChuyenKhoan(0);

        setTienThuaTraKhach(0);

        setQrUrl('');

        setPhuongThuc(
          'tien_mat'
        );

        setShowModal(true);
      }

    } catch (err) {

      console.log(err);

      message.error(
        "Không lấy được hóa đơn!"
      );
    }
  };

  /**
   * ==========================================
   * DIRECT PRINT
   * ==========================================
   */

  const handleDirectPrint = async (
    record
  ) => {

    const id =
      record.kham_benh_id;

    if (!id) {

      message.error(
        "Không tìm thấy mã khám!"
      );

      return;
    }

    try {

      const res =
        await getAll(
          `hoa-don/${id}`
        );

      console.log(
        "PRINT:",
        res
      );

      if (res) {

        const listChiTiet = [

          ...(res.dich_vu || []),

          ...(res.thuoc || [])
        ];

        setSelectedInvoice({

          ...record,

          ...res,

          chi_tiet:
            listChiTiet,

          tong_tien:
            res.tong_tien || 0
        });

        setTimeout(() => {

          handlePrint();

        }, 500);
      }

    } catch (err) {

      console.log(err);

      message.error(
        "Lỗi in hóa đơn!"
      );
    }
  };

  /**
   * ==========================================
   * CHANGE METHOD
   * ==========================================
   */

  const handleMethodChange = (e) => {

    const method =
      e.target.value;

    setPhuongThuc(method);

    setQrUrl('');

    const tongTien =
      selectedInvoice?.tong_tien || 0;

    if (
      method === 'tien_mat'
    ) {

      setTienKhachDua(
        tongTien
      );

      setTienChuyenKhoan(0);
    }

    else if (
      method === 'chuyen_khoan'
    ) {

      setTienKhachDua(0);

      setTienChuyenKhoan(
        tongTien
      );
    }

    else if (
      method === 'hon_hop'
    ) {

      setTienKhachDua(0);

      setTienChuyenKhoan(0);
    }
  };

  /**
   * ==========================================
   * CALCULATE
   * ==========================================
   */

  useEffect(() => {

    if (!selectedInvoice) return;

    const tongTien =
      selectedInvoice.tong_tien || 0;

    const tongKhachDua =
      phuongThuc === 'tien_mat'
        ? tienKhachDua
        : phuongThuc === 'hon_hop'
          ? tienKhachDua + tienChuyenKhoan
          : tienChuyenKhoan;

    const thua = tongKhachDua - tongTien;

    setTienThuaTraKhach(
      thua > 0 ? thua : 0
    );

  }, [

    tienKhachDua,
    tienChuyenKhoan,
    phuongThuc,
    selectedInvoice
  ]);

  /**
   * ==========================================
   * QR
   * ==========================================
   */

  const handleGenerateQrClick = () => {

    if (!selectedInvoice) return;

    let amount = 0;

    if (
      phuongThuc === 'chuyen_khoan'
    ) {

      amount =
        selectedInvoice.tong_tien;
    }

    else if (
      phuongThuc === 'hon_hop'
    ) {

      amount =
        tienChuyenKhoan;
    }

    if (amount <= 0) {

      message.warning(
        "Tiền chuyển khoản không hợp lệ!"
      );

      return;
    }

    const description =
      encodeURIComponent(
        `THANH TOAN ${selectedInvoice.kham_benh_id}`
      );

    const url =
      `https://img.vietqr.io/image/${BANK_ID}-${ACCOUNT_NUMBER}-compact2.png?amount=${amount}&addInfo=${description}&accountName=${encodeURIComponent(ACCOUNT_NAME)}`;

    setQrUrl(url);
  };

  /**
   * ==========================================
   * CONFIRM PAYMENT
   * ==========================================
   */

  const handleConfirmPayment = async () => {

    if (!selectedInvoice) return;

    const id =
      selectedInvoice.kham_benh_id;

    const tongTien =
      selectedInvoice.tong_tien || 0;

    if (

      phuongThuc === 'tien_mat'

      &&

      tienKhachDua < tongTien

    ) {

      message.warning(
        "Khách đưa chưa đủ tiền!"
      );

      return;
    }

    if (

      phuongThuc === 'hon_hop'

      &&

      (
        tienKhachDua +
        tienChuyenKhoan
      ) < tongTien

    ) {

      message.warning(
        "Khách thanh toán chưa đủ!"
      );

      return;
    }

    try {

      const payload = {

        tong_tien:
          tongTien,

        phuong_thuc_thanh_toan:
          phuongThuc,

        tien_mat_khach_dua:
          tienKhachDua,

        tien_chuyen_khoan:
          tienChuyenKhoan,

        tien_tra_lai:
          tienThuaTraKhach
      };

      console.log(
        "PAYLOAD:",
        payload
      );

      const res = await create(

        `hoa-don/thanh-toan/${id}`,

        payload
      );

      if (tienThuaTraKhach > 0) {

        if (!caLamViec?.id) {
          message.warning(
            "Đã thanh toán nhưng chưa tạo được phiếu trả vì chưa có ca đang mở!"
          );
        } else {
          try {
            await create('/phieu-thu-chi-ca', {
              ca_id: caLamViec.id,
              loai_phieu: 'chi',
              so_tien: tienThuaTraKhach,
              ly_do: `Trả tiền thừa hóa đơn khám #${id}`
            });

            message.success(
              "Đã tự động tạo phiếu trả tiền thừa!"
            );
          } catch (phieuError) {
            console.log("Lỗi tạo phiếu trả:", phieuError);
            message.warning(
              "Thanh toán thành công nhưng tạo phiếu trả tiền thừa thất bại!"
            );
          }
        }
      }

      console.log(
        "PAYMENT:",
        res
      );

      message.success(
        "Thanh toán thành công!"
      );

      setShowModal(false);

      fetchInvoices();
      fetchFundData();

    } catch (err) {

      console.log(err);

      message.error(
        "Thanh toán thất bại!"
      );
    }
  };

  /**
   * ==========================================
   * FILTER
   * ==========================================
   */

  const filteredInvoices =
    invoices.filter(item => {

      const text =
        searchText.toLowerCase();

      const hoTen =
        item
          ?.benh_nhan
          ?.ho_ten
          ?.toLowerCase()

        || '';

      return hoTen.includes(text);
    });

  /**
   * ==========================================
   * COLUMNS
   * ==========================================
   */

  const columns = [

    {
      title: 'Mã khám',

      dataIndex: 'kham_benh_id',

      render: (value) => (
        <b>#{value}</b>
      )
    },

    {
      title: 'Bệnh nhân',

      render: (_, record) => (

        <div>

          <div
            style={{
              fontWeight: 600
            }}
          >

            {
              record
                ?.benh_nhan
                ?.ho_ten
            }

          </div>

          <div
            style={{
              color: '#888'
            }}
          >

            {
              record
                ?.benh_nhan
                ?.so_dien_thoai
            }

          </div>

        </div>
      )
    },

    {
      title: 'Trạng thái',

      render: (_, record) => {

        const paid =
          checkPaid(record);

        return paid

          ? (

            <div
              style={{
                color: '#52c41a',
                fontWeight: 700
              }}
            >

              Đã thanh toán

            </div>
          )

          : (

            <div
              style={{
                color: '#faad14',
                fontWeight: 700
              }}
            >

              Chưa thanh toán

            </div>
          );
      }
    },

    {
      title: 'Thao tác',

      render: (_, record) => {

        const paid =
          checkPaid(record);

        return (

          <Space>

            <Button

              type="primary"

              disabled={paid}

              icon={
                <CreditCardOutlined />
              }

              onClick={() =>
                handleOpenPayment(record)
              }
            >

              {
                paid
                  ? 'Đã thanh toán'
                  : 'Thanh toán'
              }

            </Button>

            <Button

              icon={
                <PrinterOutlined />
              }

              onClick={() =>
                handleDirectPrint(record)
              }
            >

              In bill

            </Button>

          </Space>
        );
      }
    }
  ];

  return (

    <div
      style={{
        padding: 24
      }}
    >

      <Card>

        <Title level={4}>

          Quản lý thanh toán

        </Title>

        <div style={{ marginBottom: 20, padding: '12px 16px', borderRadius: 8, background: '#f6ffed', border: '1px solid #b7eb8f', fontSize: 16, fontWeight: 700 }}>
          Số tiền hiện có trong quỹ: {Number(quy?.so_du_hien_tai || 0).toLocaleString()} đ
        </div>

        <Input

          placeholder="Tìm bệnh nhân"

          prefix={<SearchOutlined />}

          value={searchText}

          onChange={(e) =>
            setSearchText(
              e.target.value
            )
          }

          style={{
            marginBottom: 20,
            width: 300
          }}
        />

        <Table

          columns={columns}

          dataSource={filteredInvoices}

          loading={loading}

          rowKey="kham_benh_id"
        />

      </Card>

      <Card style={{ marginTop: 20 }}>
        <Title level={4}>Giao dịch quỹ gần đây</Title>

        <Table
          dataSource={giaoDichQuy}
          rowKey={(record, index) => record.id || index}
          pagination={{ pageSize: 8 }}
          locale={{ emptyText: 'Chưa có giao dịch quỹ' }}
          columns={[
            {
              title: 'Loại',
              render: (_, item) => item.loai_phieu || item.loai || '---'
            },
            {
              title: 'Số tiền',
              render: (_, item) => `${Number(item.so_tien || 0).toLocaleString()} đ`
            },
            {
              title: 'Nội dung',
              render: (_, item) => item.ly_do || item.noi_dung || '---'
            },
            {
              title: 'Thời gian',
              render: (_, item) => item.created_at
                ? new Date(item.created_at).toLocaleString('vi-VN')
                : '---'
            }
          ]}
        />
      </Card>

      {/* ================================= */}
      {/* MODAL */}
      {/* ================================= */}

      <Modal

        title="THANH TOÁN"

        open={showModal}

        onCancel={() =>
          setShowModal(false)
        }

        footer={null}

        width={900}
      >

        {

          selectedInvoice

          &&

          (

            <div>

              <h3>

                {
                  selectedInvoice
                    ?.benh_nhan
                    ?.ho_ten
                }

              </h3>

              <Table

                dataSource={
                  selectedInvoice
                    ?.chi_tiet || []
                }

                rowKey={(r, i) => i}

                pagination={false}

                columns={[

                  {
                    title: 'Tên',

                    render: (_, item) => (
                      console.log(item),
                      item.ten

                      ||

                      item.ten_dich_vu

                      ||

                      item.ten_thuoc
                    )
                  },

                  {
                    title: 'SL',

                    dataIndex: 'so_luong',

                    render: (v) =>
                      v || 1
                  },

                  {
                    title: 'Giá',

                    render: (_, item) => (

                      Number(

                        item.gia

                        ||

                        item.don_gia

                        ||

                        item.thanh_tien

                        ||

                        0

                      ).toLocaleString()

                      + ' đ'
                    )
                  }
                ]}
              />

              <div

                style={{

                  marginTop: 20,

                  fontSize: 28,

                  fontWeight: 700,

                  color: 'red'
                }}
              >

                Tổng:

                {

                  Number(
                    selectedInvoice
                      ?.tong_tien || 0
                  ).toLocaleString()

                }

                đ

              </div>

              <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 8, background: '#f6ffed', border: '1px solid #b7eb8f', fontWeight: 700 }}>
                Quỹ hiện có: {Number(quy?.so_du_hien_tai || 0).toLocaleString()} đ
              </div>

              {/* PAYMENT METHOD */}

              <div
                style={{
                  marginTop: 20
                }}
              >

                <Radio.Group

                  value={phuongThuc}

                  onChange={
                    handleMethodChange
                  }
                >

                  <Radio value="tien_mat">

                    Tiền mặt

                  </Radio>

                  <Radio value="chuyen_khoan">

                    Chuyển khoản

                  </Radio>

                  <Radio value="hon_hop">

                    Hỗn hợp

                  </Radio>

                </Radio.Group>

              </div>

              {/* TIỀN MẶT */}

              {

                (
                  phuongThuc ===
                  'tien_mat'

                  ||

                  phuongThuc ===
                  'hon_hop'
                )

                &&

                (

                  <div
                    style={{
                      marginTop: 20
                    }}
                  >

                    <div>

                      Tiền mặt khách đưa

                    </div>

                    <InputNumber

                      style={{
                        width: '100%'
                      }}

                      value={
                        tienKhachDua
                      }

                      onChange={(v) =>
                        setTienKhachDua(
                          v || 0
                        )
                      }
                    />

                  </div>
                )
              }

              {/* CK */}

              {

                (
                  phuongThuc ===
                  'chuyen_khoan'

                  ||

                  phuongThuc ===
                  'hon_hop'
                )

                &&

                (

                  <div
                    style={{
                      marginTop: 20
                    }}
                  >

                    <div>

                      Tiền chuyển khoản

                    </div>

                    <InputNumber

                      style={{
                        width: '100%'
                      }}

                      value={
                        tienChuyenKhoan
                      }

                      onChange={(v) =>
                        setTienChuyenKhoan(
                          v || 0
                        )
                      }
                    />

                    <Button

                      style={{
                        marginTop: 12
                      }}

                      icon={
                        <QrcodeOutlined />
                      }

                      onClick={
                        handleGenerateQrClick
                      }
                    >

                      Tạo QR

                    </Button>

                    {

                      qrUrl

                      &&

                      (

                        <div
                          style={{
                            marginTop: 20
                          }}
                        >

                          <img

                            src={qrUrl}

                            alt="QR"

                            style={{
                              width: 220
                            }}
                          />

                        </div>
                      )
                    }

                  </div>
                )
              }

              {/* TIỀN THỪA */}

              {

                (phuongThuc === 'tien_mat' || phuongThuc === 'hon_hop')

                &&

                (

                  <div
                    style={{
                      marginTop: 20,
                      fontWeight: 700
                    }}
                  >

                    Tiền thừa:

                    {

                      Number(
                        tienThuaTraKhach
                      ).toLocaleString()

                    }

                    đ

                    {tienThuaTraKhach > 0 && (
                      <div style={{ marginTop: 6, color: '#cf1322' }}>
                        Khi xác nhận sẽ tự tạo phiếu chi trả lại khách.
                      </div>
                    )}

                  </div>
                )
              }

              {/* BUTTON */}

              <div

                style={{

                  marginTop: 30,

                  display: 'flex',

                  justifyContent:
                    'flex-end',

                  gap: 10
                }}
              >

                <Button
                  onClick={() =>
                    setShowModal(false)
                  }
                >

                  Đóng

                </Button>

                <Button

                  icon={
                    <PrinterOutlined />
                  }

                  onClick={handlePrint}
                >

                  In hóa đơn

                </Button>

                <Button

                  type="primary"

                  icon={
                    <CheckCircleOutlined />
                  }

                  onClick={
                    handleConfirmPayment
                  }
                >

                  Xác nhận thanh toán

                </Button>

              </div>

            </div>
          )
        }

      </Modal>

      {/* ================================= */}
      {/* PRINT */}
      {/* ================================= */}

      <div style={{ display: 'none' }}>

        <InvoiceTemplate

          ref={componentRef}

          data={selectedInvoice}
        />

      </div>

    </div>
  );
};

export default PaymentManagement;