'use client';

import React, { useState, useEffect } from 'react';
import { Typography, Divider, Card, List, Tag, message } from 'antd';
import { UserAddOutlined, TeamOutlined } from '@ant-design/icons';
import LayoutApp from '../../components/LayoutApp';
import RegisterForm from '../../components/RegisterForm';

const { Title } = Typography;

export default function Register() {
  const [students, setStudents] = useState([]);
  const [recentRegistrations, setRecentRegistrations] = useState([]);

  useEffect(() => {
    const savedStudents = localStorage.getItem('students');
    if (savedStudents) {
      const parsedStudents = JSON.parse(savedStudents);
      setStudents(parsedStudents);
      setRecentRegistrations(parsedStudents.slice(-5).reverse());
    }
  }, []);

  const handleRegistration = (studentData) => {
    const newStudent = {
      ...studentData,
      key: Date.now().toString(),
    };

    const updatedStudents = [...students, newStudent];
    setStudents(updatedStudents);
    localStorage.setItem('students', JSON.stringify(updatedStudents));

    const newRecent = [newStudent, ...recentRegistrations.slice(0, 4)];
    setRecentRegistrations(newRecent);

    message.success('Student registered successfully!');
  };

  return (
    <LayoutApp>
      <div>
        <Title level={2}>
          <UserAddOutlined /> Student Registration
        </Title>
        <Divider />

        <div style={{ marginBottom: '24px' }}>
          <Title level={4}>Register a new student to the system</Title>
          <p style={{ color: '#666' }}>
            Fill out the form below to add a new student. All fields are required.
          </p>
        </div>

        <RegisterForm onSubmit={handleRegistration} />

        {recentRegistrations.length > 0 && (
          <>
            <Divider>Recent Registrations</Divider>
            <Card title="Recently Added Students" size="small">
              <List
                dataSource={recentRegistrations}
                renderItem={(student) => (
                  <List.Item>
                    <div style={{ width: '100%' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <strong>{student.fullName}</strong>
                          <span style={{ marginLeft: '16px', color: '#666' }}>
                            {student.class}
                          </span>
                        </div>
                        <div>
                          {student.extracurricular.map((activity, index) => (
                            <Tag key={index} color="blue">
                              {activity}
                            </Tag>
                          ))}
                        </div>
                      </div>
                    </div>
                  </List.Item>
                )}
              />
            </Card>
          </>
        )}
      </div>
    </LayoutApp>
  );
}
