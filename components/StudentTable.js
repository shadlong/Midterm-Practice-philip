'use client';

import React, { useState } from 'react';
import { Table, Button, Space, Tag, Popconfirm, message } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';

const StudentTable = ({ students, onEdit, onDelete }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const columns = [
    {
      title: 'Full Name',
      dataIndex: 'fullName',
      key: 'fullName',
      sorter: (a, b) => a.fullName.localeCompare(b.fullName),
    },
    {
      title: 'Class',
      dataIndex: 'class',
      key: 'class',
      filters: [
        { text: 'Class 10', value: 'Class 10' },
        { text: 'Class 11', value: 'Class 11' },
        { text: 'Class 12', value: 'Class 12' },
      ],
      onFilter: (value, record) => record.class.includes(value),
    },
    {
      title: 'Extracurricular',
      dataIndex: 'extracurricular',
      key: 'extracurricular',
      render: (activities) => (
        <>
          {activities.map((activity, index) => (
            <Tag color="blue" key={index}>
              {activity}
            </Tag>
          ))}
        </>
      ),
    },
    {
      title: 'Birth Date',
      dataIndex: 'birthDate',
      key: 'birthDate',
      sorter: (a, b) => new Date(a.birthDate) - new Date(b.birthDate),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
            size="small"
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure to delete this student?"
            onConfirm={() => onDelete(record.key)}
            okText="Yes"
            cancelText="No"
          >
            <Button
              type="primary"
              danger
              icon={<DeleteOutlined />}
              size="small"
            >
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleTableChange = (pagination) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  return (
    <Table
      columns={columns}
      dataSource={students}
      pagination={{
        current: currentPage,
        pageSize: pageSize,
        showSizeChanger: true,
        showQuickJumper: true,
        showTotal: (total, range) =>
          `${range[0]}-${range[1]} of ${total} students`,
      }}
      onChange={handleTableChange}
      rowKey="key"
    />
  );
};

export default StudentTable;
