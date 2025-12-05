import React, { useState } from "react";
import { Form, Modal, Input, Select, DatePicker, Button } from "antd";
import moment from "moment";
import { CSVLink } from "react-csv";

const App = () => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState([]);
  const [form] = Form.useForm();

  const createRecord = (values) => {
    values.date = moment(values.date).toDate();
    setData([...data, values]);
    handleClose();
  };

  const handleClose = () => {
    setOpen(false);
    form.resetFields();
  };

  return (
    <div className="bg-gray-200 min-h-screen space-y-8 py-12">
      <h1 className="text-4xl font-bold text-center">CsV Example</h1>
      <div className="bg-white rounded-lg p-4 w-9/12 mx-auto flex items-center gap-5 justify-between">
        <button
          onClick={() => setOpen(true)}
          className="bg-indigo-600 text-white font-medium px-12 py-3 rounded"
        >
          New Record
        </button>
        <CSVLink data={data}>
          <button className="bg-rose-600 text-white font-medium px-12 py-3 rounded">
            Export to CSV
          </button>
        </CSVLink>
      </div>
      <div className="bg-white rounded-lg p-4 w-9/12 mx-auto">
        <table className="w-full">
          <tbody>
            <tr className="text-left bg-rose-500 text-white">
              <th className="pl-4 py-3">Customer's name</th>
              <th>Mobil</th>
              <th>Email</th>
              <th>product</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>

            {data.map((item, index) => (
              <tr
                key={index}
                className="text-left bg-white border-b border-b-gray-200 text-black/60"
              >
                <td className="pl-4 py-3">{item.customerName}</td>
                <td>{item.mobile}</td>
                <td>{item.email}</td>
                <td>{item.product}</td>
                <td>{item.amount}</td>
                <td>{item.status}</td>
                <td>{moment(item.date).format("DD MMM YYYY, hh:mm A")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal open={open} footer={null} onCancel={handleClose}>
        <Form layout="vertical" onFinish={createRecord} form={form}>
          <Form.Item
            label="Customer's name"
            name="customerName"
            rules={[{ required: true }]}
          >
            <Input size="large" placeholder="Enter customer number" />
          </Form.Item>

          <Form.Item label="Modile" name="mobile" rules={[{ required: true }]}>
            <Input size="large" placeholder="Mobile number" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, type: "email" }]}
          >
            <Input size="large" placeholder="@gamil.com" />
          </Form.Item>

          <Form.Item
            label="Product"
            name="product"
            rules={[{ required: true }]}
          >
            <Input size="large" placeholder="Enter Product  name" />
          </Form.Item>

          <Form.Item label="Amount" name="amount" rules={[{ required: true }]}>
            <Input
              size="large"
              placeholder="Enter your amount"
              className="!w-full"
            />
          </Form.Item>

          <Form.Item label="Status" name="status" rules={[{ required: true }]}>
            <Select size="large" placeholder="Choose status">
              <Select.Option value="cold">Cold</Select.Option>
              <Select.Option value="hot">Hot</Select.Option>
              <Select.Option value="closed">Closed</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item label="Date" name="date" rules={[{ required: true }]}>
            <DatePicker size="large" className="!w-full" />
          </Form.Item>

          <Form.Item>
            <Button size="large" htmlType="submit" type="primary">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default App;
