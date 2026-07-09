import React, {
  useState,
  useEffect,
  useRef
} from "react";

import PrintHoaDonThuoc
from "./InHoaDonThuoc";

import {
  Card,
  Form,
  Input,
  Button,
  Table,
  InputNumber,
  Space,
  Typography,
  message,
  Modal,
  Radio
} from "antd";

import {
  PlusOutlined,
  DeleteOutlined,
  PrinterOutlined
} from "@ant-design/icons";

import {
  getAll,
  create
} from "../../services/api";

import {
  useReactToPrint
} from "react-to-print";

const { Title } = Typography;

const XuatThuocNgoai = ({
  reloadThuoc
}) => {

  const [form] = Form.useForm();

  const [thuocList, setThuocList] =
    useState([]);

  const [items, setItems] =
    useState([]);

  const [hoaDon, setHoaDon] =
    useState(null);

  const [openModal, setOpenModal] =
    useState(false);

  const [searchThuoc, setSearchThuoc] =
    useState("");

  const [openPayment, setOpenPayment] =
    useState(false);

  const [paymentMethod, setPaymentMethod] =
    useState("Tiền mặt");
    
const [tienKhachDua, setTienKhachDua] =
  useState(0);

const [tienThua, setTienThua] =
  useState(0);
  const printRef = useRef(null);

  // =====================================================
  // LOAD THUỐC
  // =====================================================

  const loadThuoc = async () => {

    try {

      const data =
        await getAll("thuoc");

      setThuocList(

        Array.isArray(data)
          ? data
          : data.data || []

      );

    } catch (err) {

      message.error(
        "Không tải được thuốc!"
      );

    }

  };

  useEffect(() => {

    loadThuoc();

  }, []);

  // =====================================================
  // FILTER
  // =====================================================

  const filteredThuoc =
    thuocList.filter(item =>

      item.ten_thuoc
        ?.toLowerCase()
        .includes(
          searchThuoc.toLowerCase()
        )

    );

  // =====================================================
  // THÊM THUỐC
  // =====================================================

  const handleAddThuoc = (
    thuoc
  ) => {

    const existed =
      items.find(
        item =>
          item.thuoc_id === thuoc.id
      );

    if (existed) {

      message.warning(
        "Thuốc đã tồn tại!"
      );

      return;

    }

    setItems(prev => [

      ...prev,

      {

        key: Date.now(),

        thuoc_id:
          thuoc.id,

        ten_thuoc:
          thuoc.ten_thuoc,

        so_luong: 1,

        lieu_dung:
          "Sáng 1, Chiều 1",

        don_gia:
          thuoc.gia || 0

      }

    ]);

    setOpenModal(false);

  };

  // =====================================================
  // UPDATE
  // =====================================================

  const updateItem = (
    key,
    field,
    value
  ) => {

    setItems(

      items.map(item =>

        item.key === key

          ? {
              ...item,
              [field]: value
            }

          : item

      )

    );

  };

  // =====================================================
  // XOÁ
  // =====================================================

  const handleDelete = (
    key
  ) => {

    setItems(

      items.filter(
        item => item.key !== key
      )

    );

  };

  // =====================================================
  // TỔNG
  // =====================================================

  const tongTien =
    items.reduce(

      (sum, item) =>

        sum +

        (
          item.so_luong *
          item.don_gia
        ),

      0

    );

  // =====================================================
  // PRINT
  // =====================================================
useEffect(() => {

  if (
    paymentMethod === "Tiền mặt"
  ) {

    const thua =
      tienKhachDua - tongTien;

    setTienThua(
      thua > 0 ? thua : 0
    );
  }

}, [
  tienKhachDua,
  tongTien,
  paymentMethod
]);
  const handlePrint =
    useReactToPrint({

      contentRef: printRef

    });

  // =====================================================
  // SUBMIT
  // =====================================================

  const handleSubmit = async (
    values
  ) => {

    try {

      const payload = {

        ...values,

        tien_khach_dua:
          paymentMethod === "Tiền mặt"
            ? tienKhachDua
            : tongTien,
        phuong_thuc_thanh_toan:
          paymentMethod === "Tiền mặt"
            ? "tien_mat"
            : "chuyen_khoan",

        tong_tien:
          tongTien,

        chi_tiet:
          [...items],

        prescription:
          [...items]

      };

      await create(
        "xuat-thuoc-ngoai",
        payload
      );

      // reload tab kho thuốc
      if(reloadThuoc){

        await reloadThuoc();

      }

      // reload modal thuốc
      await loadThuoc();

      setHoaDon(payload);

      message.success(
        "Xuất thuốc thành công!"
      );

      setTimeout(() => {

        handlePrint();

      }, 500);

      form.resetFields();

      setItems([]);

      setSearchThuoc("");

    } catch (err) {

      console.log(err);

      message.error(
        "Xuất thuốc thất bại!"
      );

    }

  };

  // =====================================================
  // TABLE
  // =====================================================

  const columns = [

    {
      title: "Tên thuốc",

      dataIndex:
        "ten_thuoc"
    },

    {
      title: "SL",

      width: 100,

      render: (_, record) => (

        <InputNumber

          min={1}

          value={
            record.so_luong
          }

          onChange={(value) =>

            updateItem(
              record.key,
              "so_luong",
              value
            )

          }

        />

      )
    },

    {
      title: "Liều dùng",

      render: (_, record) => (

        <Input

          value={
            record.lieu_dung
          }

          onChange={(e) =>

            updateItem(
              record.key,
              "lieu_dung",
              e.target.value
            )

          }

        />

      )
    },

    {
      title: "Đơn giá",

      width: 150,

      render: (_, record) => (

        <InputNumber

          style={{
            width: "100%"
          }}

          value={
            record.don_gia
          }

          onChange={(value) =>

            updateItem(
              record.key,
              "don_gia",
              value
            )

          }

        />

      )
    },

    {
      title: "Thành tiền",

      width: 150,

      render: (_, record) => (

        <b>

          {
            (
              record.so_luong *
              record.don_gia
            ).toLocaleString()
          } đ

        </b>

      )
    },

    {
      title: "",

      width: 80,

      render: (_, record) => (

        <Button

          danger

          icon={
            <DeleteOutlined />
          }

          onClick={() =>
            handleDelete(
              record.key
            )
          }

        />

      )
    }

  ];

  return (

    <div
      style={{
        padding: 20
      }}
    >

      <Card>

        <Title level={3}>

          Xuất thuốc ngoài

        </Title>

        <Form

          form={form}

          layout="vertical"

          onFinish={handleSubmit}

        >

          <Form.Item

            label="Tên khách hàng"

            name="ten_khach"

            rules={[
              {
                required: true,
                message:
                  "Nhập tên khách!"
              }
            ]}

          >

            <Input />

          </Form.Item>

          <Form.Item
            label="Địa chỉ"
            name="dia_chi"
          >

            <Input />

          </Form.Item>

          <Form.Item
            label="Số điện thoại"
            name="so_dien_thoai"
          >

            <Input />

          </Form.Item>

          <Button

            type="primary"

            icon={
              <PlusOutlined />
            }

            onClick={() =>
              setOpenModal(true)
            }

            style={{
              marginBottom: 20
            }}

          >

            Chọn thuốc

          </Button>

          <Table

            bordered

            pagination={false}

            dataSource={items}

            columns={columns}

            rowKey="key"

          />

          <div
            style={{
              marginTop: 20,
              fontSize: 20,
              fontWeight: 700
            }}
          >

            Tổng tiền:
            {" "}

            {
              tongTien.toLocaleString()
            } đ

          </div>

          <Space
            style={{
              marginTop: 20
            }}
          >

            <Button

              type="primary"

              onClick={() =>
                setOpenPayment(true)
              }

            >

              Xuất thuốc

            </Button>

            <Button

              icon={
                <PrinterOutlined />
              }

              onClick={() =>
                handlePrint()
              }

            >

              In hóa đơn

            </Button>

          </Space>

        </Form>

      </Card>

      {/* =====================================
          MODAL THUỐC
      ===================================== */}

      <Modal

        open={openModal}

        footer={null}

        width={1000}

        onCancel={() =>
          setOpenModal(false)
        }

        title="Kho thuốc"

      >

        <Input

          placeholder="🔍 Tìm thuốc..."

          style={{
            marginBottom: 20
          }}

          value={searchThuoc}

          onChange={(e) =>
            setSearchThuoc(
              e.target.value
            )
          }

        />

        <Table

          rowKey="id"

          dataSource={filteredThuoc}

          pagination={false}

          columns={[

            {
              title: "Thuốc",

              dataIndex:
                "ten_thuoc"
            },

            {
              title: "Tồn kho",

              dataIndex:
                "so_luong_ton"
            },

            {
              title: "Giá",

              render: (_, r) => (

                <b>

                  {
                    Number(
                      r.gia || 0
                    ).toLocaleString()
                  } đ

                </b>

              )
            },

            {
              title: "Thao tác",

              render: (_, r) => (

                <Button

                  type="primary"

                  onClick={() =>
                    handleAddThuoc(r)
                  }

                >

                  + Thêm

                </Button>

              )
            }

          ]}

        />

      </Modal>

      {/* =====================================
          MODAL THANH TOÁN
      ===================================== */}
      <Modal

open={openPayment}

title="Phương thức thanh toán"

onCancel={() =>
setOpenPayment(false)
}

onOk={() => {

if (

  paymentMethod ===
  "Tiền mặt"

  &&

  tienKhachDua <
  tongTien

) {

  message.warning(
    "Khách đưa chưa đủ tiền!"
  );

  return;
}

form.submit();

setOpenPayment(false);

}}

>

<Radio.Group

value={paymentMethod}

onChange={(e) =>
  setPaymentMethod(
    e.target.value
  )
}


>

<Radio value="Tiền mặt">

  💵 Tiền mặt

</Radio>

<Radio value="QR">

  📱 Chuyển khoản QR

</Radio>

</Radio.Group>

{

paymentMethod ===
"Tiền mặt"

&&

(

  <>

    <div
      style={{
        marginTop: 20
      }}
    >

      Tiền khách đưa

    </div>

    <InputNumber

      style={{
        width: "100%"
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

    <div
      style={{
        marginTop: 12,
        fontWeight: 700,
        color: "#1677ff"
      }}
    >

      Tiền thừa:

      {" "}

      {
        Number(
          tienThua
        ).toLocaleString()
      }

      đ

    </div>

  </>

)


}

</Modal>


      {/* =====================================
          IN HÓA ĐƠN
      ===================================== */}

      <div
        style={{
          display: "none"
        }}
      >

        <div ref={printRef}>

          <PrintHoaDonThuoc

            customer={hoaDon}

            prescription={
              hoaDon?.prescription || []
            }

            tongTien={
              hoaDon?.tong_tien || 0
            }

          />

        </div>

      </div>

    </div>
  );
};

export default XuatThuocNgoai;
