'use client';

import React from 'react';
import {
  Form,
  Input,
  Select,
  DatePicker,
  Button,
  Card,
  Row,
  Col,
  Typography,
  Divider,
  message,
} from 'antd';
import { UserOutlined, CalendarOutlined } from '@ant-design/icons';

const { Title } = Typography;
const { Option } = Select;

const RegisterForm = ({ onSubmit, initialValues = null }) => {
  const [form] = Form.useForm();

  const extracurricularOptions = [
    'Football',
    'Basketball',
    'Chess',
    'Music',
    'Art',
    'Science Club',
    'Debate',
    'Photography',
  ];

  const classOptions = ['Class 10', 'Class 11', 'Class 12'];

  const handleSubmit = async (values) => {
    try {
      const formattedValues = {
        ...values,
        birthDate: values.birthDate.format('YYYY-MM-DD'),
        key: initialValues?.key || Date.now().toString(),
      };

      await onSubmit(formattedValues);
      form.resetFields();
      message.success(
        initialValues ? 'Student updated successfully!' : 'Student registered successfully!'
      );
    } catch (error) {
      message.error('An error occurred. Please try again.');
    }
  };

  return (
    <Row gutter={24}>
      <Col xs={24} lg={12}>
        <Card title={initialValues ? 'Edit Student' : 'Register New Student'}>
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            initialValues={initialValues}
          >
            <Form.Item
              label="Full Name"
              name="fullName"
              rules={[
                { required: true, message: 'Please enter the full name!' },
                { min: 2, message: 'Name must be at least 2 characters!' },
              ]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="Enter full name"
              />
            </Form.Item>

            <Form.Item
              label="Class"
              name="class"
              rules={[{ required: true, message: 'Please select a class!' }]}
            >
              <Select placeholder="Select class">
                {classOptions.map((className) => (
                  <Option key={className} value={className}>
                    {className}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              label="Extracurricular Activities"
              name="extracurricular"
              rules={[
                { required: true, message: 'Please select at least one activity!' },
              ]}
            >
              <Select
                mode="multiple"
                placeholder="Select extracurricular activities"
                style={{ width: '100%' }}
              >
                {extracurricularOptions.map((activity) => (
                  <Option key={activity} value={activity}>
                    {activity}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              label="Birth Date"
              name="birthDate"
              rules={[{ required: true, message: 'Please select birth date!' }]}
            >
              <DatePicker
                style={{ width: '100%' }}
                placeholder="Select birth date"
                disabledDate={(current) => {
                  // Disable future dates
                  return current && current > new Date();
                }}
              />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block>
                {initialValues ? 'Update Student' : 'Register Student'}
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Col>

      <Col xs={24} lg={12}>
        <Card title="Preview">
          <div style={{ padding: '16px' }}>
            <Title level={4}>Form Preview</Title>
            <Divider />
            <div style={{ marginTop: '16px' }}>
              <p><strong>Full Name:</strong> {form.getFieldValue('fullName') || 'Not entered'}</p>
              <p><strong>Class:</strong> {form.getFieldValue('class') || 'Not selected'}</p>
              <p><strong>Extracurricular:</strong> {
                form.getFieldValue('extracurricular')?.length > 0
                  ? form.getFieldValue('extracurricular').join(', ')
                  : 'Not selected'
              }</p>
              <p><strong>Birth Date:</strong> {
                form.getFieldValue('birthDate')
                  ? form.getFieldValue('birthDate').format('YYYY-MM-DD')
                  : 'Not selected'
              }</p>
            </div>
          </div>
        </Card>
      </Col>
    </Row>
  );
};

export default RegisterForm;
