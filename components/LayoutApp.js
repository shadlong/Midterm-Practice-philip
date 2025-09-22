'use client';

import React, { useState } from 'react';
import {
  Layout,
  Menu,
  Breadcrumb,
  Typography,
  Button,
  Divider,
} from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  UserAddOutlined,
  HomeOutlined,
} from '@ant-design/icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const { Header, Sider, Content, Footer } = Layout;
const { Title } = Typography;

const LayoutApp = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: <Link href="/">Dashboard</Link>,
    },
    {
      key: '/students',
      icon: <UserOutlined />,
      label: <Link href="/students">Student List</Link>,
    },
    {
      key: '/register',
      icon: <UserAddOutlined />,
      label: <Link href="/register">Registration</Link>,
    },
  ];

  const getBreadcrumbItems = () => {
    const pathSegments = pathname.split('/').filter(Boolean);

    const breadcrumbItems = [
      {
        title: <Link href="/"><HomeOutlined /></Link>,
      },
    ];

    if (pathSegments.length > 0) {
      pathSegments.forEach((segment, index) => {
        const path = '/' + pathSegments.slice(0, index + 1).join('/');
        const title = segment.charAt(0).toUpperCase() + segment.slice(1);

        breadcrumbItems.push({
          title: path === pathname ? title : <Link href={path}>{title}</Link>,
        });
      });
    }

    return breadcrumbItems;
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
      >
        <div className="logo" style={{ height: 32, margin: 16, background: 'rgba(255, 255, 255, 0.2)' }} />
        <Menu
          theme="dark"
          defaultSelectedKeys={[pathname]}
          mode="inline"
          items={menuItems}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: '#fff' }}>
          <div style={{ padding: '0 24px' }}>
            <Title level={3} style={{ margin: 0 }}>
              Student Management Dashboard
            </Title>
          </div>
        </Header>
        <Content style={{ margin: '0 16px' }}>
          <Breadcrumb style={{ margin: '16px 0' }} items={getBreadcrumbItems()} />
          <div style={{ padding: 24, background: '#fff', minHeight: 360 }}>
            {children}
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          Student Management Dashboard ©2024 Created with Ant Design
        </Footer>
      </Layout>
    </Layout>
  );
};

export default LayoutApp;
