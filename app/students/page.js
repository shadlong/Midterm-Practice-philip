'use client';

import React, { useState, useEffect } from 'react';
import {
  Typography,
  Button,
  Divider,
  Space,
  Modal,
  message,
} from 'antd';
import {
  UserOutlined,
  PlusOutlined,
  EditOutlined,
} from '@ant-design/icons';
import LayoutApp from '../../components/LayoutApp';
import StudentTable from '../../components/StudentTable';
import RegisterForm from '../../components/RegisterForm';

const { Title } = Typography;

export default function Students() {
  const [students, setStudents] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    const savedStudents = localStorage.getItem('students');
    if (savedStudents) {
      setStudents(JSON.parse(savedStudents));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  const handleAddStudent = (studentData) => {
    const newStudent = {
      ...studentData,
      key: Date.now().toString(),
    };
    setStudents([...students, newStudent]);
    setIsModalVisible(false);
  };

  const handleEditStudent = (studentData) => {
    const updatedStudents = students.map(student =>
      student.key === studentData.key ? studentData : student
    );
    setStudents(updatedStudents);
    setIsModalVisible(false);
    setEditingStudent(null);
  };

  const handleDeleteStudent = (key) => {
    const updatedStudents = students.filter(student => student.key !== key);
    setStudents(updatedStudents);
    message.success('Student deleted successfully!');
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setIsModalVisible(true);
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    setEditingStudent(null);
  };

  return (
    <LayoutApp>
      <div>
        <Title level={2}>
          <UserOutlined /> Student List
        </Title>
        <Divider />

        <div style={{ marginBottom: '16px' }}>
          <Space>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setIsModalVisible(true)}
            >
              Add New Student
            </Button>
            <span style={{ marginLeft: '16px', color: '#666' }}>
              Total Students: {students.length}
            </span>
          </Space>
        </div>

        <StudentTable
          students={students}
          onEdit={handleEdit}
          onDelete={handleDeleteStudent}
        />

        <Modal
          title={editingStudent ? 'Edit Student' : 'Add New Student'}
          open={isModalVisible}
          onCancel={handleModalCancel}
          footer={null}
          width={1000}
        >
          <RegisterForm
            onSubmit={editingStudent ? handleEditStudent : handleAddStudent}
            initialValues={editingStudent}
          />
        </Modal>
      </div>
    </LayoutApp>
  );
}
