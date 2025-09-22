'use client';

import React from 'react';
import { Typography, Button, Divider, Row, Col, Card, Statistic } from 'antd';
import {
  UserOutlined,
  UserAddOutlined,
  DashboardOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import LayoutApp from '../components/LayoutApp';

const { Title, Paragraph } = Typography;

export default function Dashboard() {
  return (
    <LayoutApp>
      <div>
        <Title level={2}>
          <DashboardOutlined /> Dashboard
        </Title>
        <Divider />

        <div style={{ marginBottom: '24px' }}>
          <Title level={3}>Welcome to Student Management Dashboard</Title>
          <Paragraph>
            Manage your students efficiently with our comprehensive dashboard.
            Use the navigation menu to access different features.
          </Paragraph>
        </div>

        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Total Students"
                value={0}
                prefix={<TeamOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Active Classes"
                value={0}
                prefix={<UserOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Activities"
                value={8}
                prefix={<DashboardOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="New This Month"
                value={0}
                prefix={<UserAddOutlined />}
              />
            </Card>
          </Col>
        </Row>

        <Divider>Quick Actions</Divider>

        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={8}>
            <Button
              type="primary"
              size="large"
              block
              icon={<UserAddOutlined />}
              style={{ height: 'auto', padding: '16px' }}
            >
              Register New Student
            </Button>
          </Col>
          <Col xs={24} sm={12} lg={8}>
            <Button
              size="large"
              block
              icon={<TeamOutlined />}
              style={{ height: 'auto', padding: '16px' }}
            >
              View All Students
            </Button>
          </Col>
          <Col xs={24} sm={12} lg={8}>
            <Button
              size="large"
              block
              icon={<DashboardOutlined />}
              style={{ height: 'auto', padding: '16px' }}
            >
              Generate Reports
            </Button>
          </Col>
        </Row>
      </div>
    </LayoutApp>
  );
}
