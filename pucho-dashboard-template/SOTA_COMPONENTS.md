# SOTA UI Component Libraries Reference

> **MANDATORY RULE:** When building any Pucho dashboard, you MUST use components from these SOTA UI libraries instead of hardcoding raw HTML/CSS. Pick the library that best fits the project requirements. You may MIX libraries within a single project (e.g., HeroUI for layout + Ant Design for tables + Radix for accessibility primitives).

---

## 1. LIBRARY OVERVIEW & INSTALLATION

### Material UI (MUI) — Enterprise-Grade Components
- **Best For:** Complex enterprise dashboards, data-heavy UIs, advanced theming
- **Website:** https://mui.com/
- **Install:**
```bash
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material
# For data grids:
npm install @mui/x-data-grid
# For date pickers:
npm install @mui/x-date-pickers
```
- **Setup:** Wrap app in `<ThemeProvider>` with custom theme
```jsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const puchoTheme = createTheme({
  palette: {
    primary: { main: '#8b5cf6' },
    secondary: { main: '#3b82f6' },
    background: { default: '#f8f9fc', paper: '#ffffff' },
    text: { primary: '#111834' },
  },
  typography: { fontFamily: '"Space Grotesk", "Inter", sans-serif' },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 9999, textTransform: 'none', fontWeight: 600 } } },
    MuiCard: { styleOverrides: { root: { borderRadius: 16, boxShadow: '0px 10px 10px rgba(0,0,0,0.02)' } } },
  },
});

// Usage: <ThemeProvider theme={puchoTheme}><CssBaseline /><App /></ThemeProvider>
```

### HeroUI (Previously NextUI) — Beautiful by Default
- **Best For:** Stunning visual dashboards, modern glassmorphic UIs, rapid prototyping
- **Website:** https://heroui.com/
- **Built on:** Tailwind CSS v4 + React Aria (accessible by default)
- **Install:**
```bash
npm install @heroui/react framer-motion
```
- **Setup:** Add HeroUI plugin to tailwind config, wrap app in `<HeroUIProvider>`
```jsx
import { HeroUIProvider } from '@heroui/react';
// Usage: <HeroUIProvider><App /></HeroUIProvider>
```

### Ant Design — Enterprise UI System
- **Best For:** Admin panels, CRM dashboards, complex forms, data tables with filters
- **Website:** https://ant.design/
- **Install:**
```bash
npm install antd @ant-design/icons
# For charts:
npm install @ant-design/charts
```
- **Setup:** Import styles, optionally configure theme
```jsx
import { ConfigProvider } from 'antd';

const antTheme = {
  token: {
    colorPrimary: '#8b5cf6',
    borderRadius: 12,
    fontFamily: '"Space Grotesk", "Inter", sans-serif',
    colorBgBase: '#f8f9fc',
  },
};
// Usage: <ConfigProvider theme={antTheme}><App /></ConfigProvider>
```

### Chakra UI — Accessible Component Library
- **Best For:** Rapid development, accessible-first UIs, composable components
- **Website:** https://chakra-ui.com/
- **Install:**
```bash
npm install @chakra-ui/react @emotion/react
```
- **Setup:**
```jsx
import { ChakraProvider, defaultSystem } from '@chakra-ui/react';
// Usage: <ChakraProvider value={defaultSystem}><App /></ChakraProvider>
```

### Radix UI — Headless Primitives
- **Best For:** Custom-styled accessible components, combining with Tailwind
- **Website:** https://www.radix-ui.com/
- **Install (individual primitives):**
```bash
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-tabs @radix-ui/react-tooltip @radix-ui/react-popover @radix-ui/react-select @radix-ui/react-accordion
```

---

## 2. COMPONENT MAPPING — WHAT TO USE WHERE

| UI Need | Recommended Library | Component | Import |
|---------|-------------------|-----------|--------|
| **Buttons** | HeroUI | `Button` | `import { Button } from '@heroui/react'` |
| **Cards** | HeroUI | `Card, Card.Header, Card.Body, Card.Footer` | `import { Card } from '@heroui/react'` |
| **Data Tables** | Ant Design | `Table` | `import { Table, Tag, Space } from 'antd'` |
| **Advanced Data Grid** | MUI | `DataGrid` | `import { DataGrid } from '@mui/x-data-grid'` |
| **Forms** | Ant Design | `Form, Input, Select, DatePicker` | `import { Form, Input, Select } from 'antd'` |
| **Modals/Dialogs** | HeroUI | `Modal` | `import { Modal } from '@heroui/react'` |
| **Dropdown Menus** | HeroUI | `Dropdown` | `import { Dropdown } from '@heroui/react'` |
| **Tabs** | HeroUI | `Tabs` | `import { Tabs } from '@heroui/react'` |
| **Select/Combobox** | HeroUI | `Select, SelectItem` | `import { Select, SelectItem } from '@heroui/react'` |
| **Tooltips** | HeroUI | `Tooltip` | `import { Tooltip } from '@heroui/react'` |
| **Chips/Tags** | HeroUI | `Chip` | `import { Chip } from '@heroui/react'` |
| **Avatars** | HeroUI | `Avatar` | `import { Avatar } from '@heroui/react'` |
| **Text Inputs** | HeroUI | `Input` | `import { Input } from '@heroui/react'` |
| **Notifications** | Ant Design | `notification, message` | `import { notification, message } from 'antd'` |
| **Progress Bars** | HeroUI | `ProgressBar` | `import { ProgressBar } from '@heroui/react'` |
| **Spinners** | HeroUI | `Spinner` | `import { Spinner } from '@heroui/react'` |
| **Skeleton Loaders** | HeroUI | `Skeleton` | `import { Skeleton } from '@heroui/react'` |
| **Date Pickers** | Ant Design | `DatePicker` | `import { DatePicker } from 'antd'` |
| **Sidebar/Layout** | Ant Design | `Layout, Menu, Sider` | `import { Layout, Menu } from 'antd'` |
| **Breadcrumbs** | HeroUI | `Breadcrumbs` | `import { Breadcrumbs } from '@heroui/react'` |
| **Switches** | HeroUI | `Switch` | `import { Switch } from '@heroui/react'` |
| **Pagination** | HeroUI | `Pagination` | `import { Pagination } from '@heroui/react'` |
| **Accessible Dialogs** | Radix | `Dialog` | `import * as Dialog from '@radix-ui/react-dialog'` |
| **Accessible Dropdowns** | Radix | `DropdownMenu` | `import * as DropdownMenu from '@radix-ui/react-dropdown-menu'` |
| **Charts** | Recharts | `AreaChart, BarChart, PieChart` | `import { AreaChart, ... } from 'recharts'` |

---

## 3. COMPONENT USAGE PATTERNS

### 3.1 HeroUI Button (Primary Choice for Buttons)
```jsx
import { Button, Spinner } from '@heroui/react';

// Variants: primary, secondary, tertiary, outline, ghost, danger
// Sizes: sm, md, lg
// Props: isDisabled, isPending, isIconOnly, fullWidth, onPress

<Button variant="primary" size="md" onPress={() => handleAction()}>
  Submit
</Button>

<Button variant="outline" isPending={loading}>
  {loading ? <Spinner size="sm" /> : 'Save Changes'}
</Button>

<Button variant="danger" isIconOnly aria-label="Delete">
  <TrashIcon />
</Button>
```

### 3.2 HeroUI Card
```jsx
import { Card } from '@heroui/react';

<Card className="p-6">
  <Card.Header className="flex justify-between items-center">
    <h3 className="text-lg font-semibold">Revenue</h3>
    <Chip variant="success">+12%</Chip>
  </Card.Header>
  <Card.Body>
    <p className="text-3xl font-bold">₹4,52,000</p>
  </Card.Body>
  <Card.Footer>
    <span className="text-sm text-gray-500">Updated 2 mins ago</span>
  </Card.Footer>
</Card>
```

### 3.3 Ant Design Table (Primary Choice for Data Tables)
```jsx
import { Table, Tag, Space, Input, Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const columns = [
  {
    title: 'Order ID',
    dataIndex: 'orderId',
    key: 'orderId',
    sorter: (a, b) => a.orderId.localeCompare(b.orderId),
  },
  {
    title: 'Customer',
    dataIndex: 'customer',
    key: 'customer',
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm }) => (
      <div style={{ padding: 8 }}>
        <Input placeholder="Search customer" value={selectedKeys[0]}
          onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={confirm} style={{ width: 188, marginBottom: 8, display: 'block' }} />
        <Button type="primary" onClick={confirm} icon={<SearchOutlined />} size="small">Search</Button>
      </div>
    ),
    filterIcon: filtered => <SearchOutlined style={{ color: filtered ? '#8b5cf6' : undefined }} />,
    onFilter: (value, record) => record.customer.toLowerCase().includes(value.toLowerCase()),
  },
  {
    title: 'Amount',
    dataIndex: 'amount',
    key: 'amount',
    sorter: (a, b) => a.rawAmount - b.rawAmount,
    render: (text) => <span className="font-semibold">₹{text}</span>,
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
    filters: [
      { text: 'Completed', value: 'Completed' },
      { text: 'Pending', value: 'Pending' },
      { text: 'Failed', value: 'Failed' },
    ],
    onFilter: (value, record) => record.status === value,
    render: (status) => {
      const colorMap = { Completed: 'green', Pending: 'gold', Failed: 'red', 'In Progress': 'blue' };
      return <Tag color={colorMap[status]}>{status}</Tag>;
    },
  },
  {
    title: 'Actions',
    key: 'actions',
    render: (_, record) => (
      <Space>
        <Button type="link" size="small">View</Button>
        <Button type="link" size="small" danger>Delete</Button>
      </Space>
    ),
  },
];

<Table
  columns={columns}
  dataSource={data}
  rowKey="orderId"
  pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `Total ${total} items` }}
  bordered
  scroll={{ x: 800 }}
  rowSelection={{ type: 'checkbox' }}
/>
```

### 3.4 MUI DataGrid (For Very Large Datasets)
```jsx
import { DataGrid, GridToolbar } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'customer', headerName: 'Customer', width: 200, editable: true },
  { field: 'amount', headerName: 'Amount (₹)', width: 150, type: 'number' },
  {
    field: 'status', headerName: 'Status', width: 130,
    renderCell: (params) => (
      <Chip label={params.value} color={params.value === 'Completed' ? 'success' : 'warning'} size="small" />
    ),
  },
];

<DataGrid
  rows={data}
  columns={columns}
  pageSize={10}
  rowsPerPageOptions={[5, 10, 25]}
  checkboxSelection
  disableSelectionOnClick
  slots={{ toolbar: GridToolbar }}
  sx={{ border: 'none', '& .MuiDataGrid-cell:hover': { color: '#8b5cf6' } }}
/>
```

### 3.5 HeroUI Modal
```jsx
import { Modal, Button } from '@heroui/react';
import { useState } from 'react';

function ConfirmModal({ isOpen, onClose, onConfirm, title, message }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} backdrop="blur" size="md">
      <Modal.Content>
        <Modal.Header className="flex flex-col gap-1">{title}</Modal.Header>
        <Modal.Body><p className="text-gray-600">{message}</p></Modal.Body>
        <Modal.Footer>
          <Button variant="ghost" onPress={onClose}>Cancel</Button>
          <Button variant="primary" onPress={onConfirm}>Confirm</Button>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
}
```

### 3.6 HeroUI Tabs
```jsx
import { Tabs } from '@heroui/react';

<Tabs aria-label="Dashboard sections" variant="underlined" color="primary">
  <Tabs.Item key="overview" title="Overview">
    <OverviewContent />
  </Tabs.Item>
  <Tabs.Item key="analytics" title="Analytics">
    <AnalyticsContent />
  </Tabs.Item>
  <Tabs.Item key="settings" title="Settings">
    <SettingsContent />
  </Tabs.Item>
</Tabs>
```

### 3.7 HeroUI Dropdown Menu
```jsx
import { Dropdown, Button } from '@heroui/react';

<Dropdown>
  <Dropdown.Trigger>
    <Button variant="outline">Actions</Button>
  </Dropdown.Trigger>
  <Dropdown.Menu aria-label="Actions" onAction={(key) => handleAction(key)}>
    <Dropdown.Item key="edit" startContent={<EditIcon />}>Edit</Dropdown.Item>
    <Dropdown.Item key="duplicate" startContent={<CopyIcon />}>Duplicate</Dropdown.Item>
    <Dropdown.Item key="delete" className="text-danger" color="danger" startContent={<DeleteIcon />}>
      Delete
    </Dropdown.Item>
  </Dropdown.Menu>
</Dropdown>
```

### 3.8 HeroUI Input & Select
```jsx
import { Input, Select, SelectItem } from '@heroui/react';

<Input
  label="Search"
  placeholder="Search customers..."
  variant="bordered"
  startContent={<SearchIcon className="text-gray-400" />}
  onValueChange={setSearchTerm}
/>

<Select label="Status" placeholder="Filter by status" variant="bordered">
  <SelectItem key="all">All</SelectItem>
  <SelectItem key="active">Active</SelectItem>
  <SelectItem key="inactive">Inactive</SelectItem>
</Select>
```

### 3.9 HeroUI Chip (Status Badges)
```jsx
import { Chip } from '@heroui/react';

const statusColorMap = {
  Completed: 'success',
  Pending: 'warning',
  Failed: 'danger',
  'In Progress': 'primary',
  Active: 'success',
  Inactive: 'default',
};

<Chip color={statusColorMap[status]} variant="flat" size="sm">
  {status}
</Chip>
```

### 3.10 Ant Design Layout with Collapsible Sidebar
```jsx
import { Layout, Menu } from 'antd';
import {
  DashboardOutlined, UserOutlined, SettingOutlined,
  MenuFoldOutlined, MenuUnfoldOutlined
} from '@ant-design/icons';

const { Header, Sider, Content } = Layout;

function DashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { key: '/', icon: <DashboardOutlined />, label: 'Overview' },
    { key: '/customers', icon: <UserOutlined />, label: 'Customers' },
    { key: '/settings', icon: <SettingOutlined />, label: 'Settings' },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible collapsed={collapsed} onCollapse={setCollapsed}
        breakpoint="lg" collapsedWidth={80}
        style={{ background: '#fff', borderRight: '1px solid #f0f0f0' }}
      >
        <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img src="https://cdn.prod.website-files.com/690ec911550adb97c4a56495/69399fa4c6253325791cd9ce_pucho%20logo.webp"
            alt="Logo" style={{ height: 32 }} />
        </div>
        <Menu mode="inline" items={menuItems} defaultSelectedKeys={['/']}
          onClick={({ key }) => navigate(key)} />
      </Sider>
      <Layout>
        <Header style={{ background: '#fff', padding: '0 24px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center' }}>
          <Button type="text" icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)} />
        </Header>
        <Content style={{ margin: 24, padding: 24, background: '#f8f9fc', borderRadius: 16 }}>
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
```

### 3.11 Ant Design Form
```jsx
import { Form, Input, Select, DatePicker, InputNumber, Button, message } from 'antd';

function QuotationForm({ onSubmit }) {
  const [form] = Form.useForm();

  const handleFinish = async (values) => {
    try {
      await onSubmit(values);
      message.success('Quotation created successfully!');
      form.resetFields();
    } catch (err) {
      message.error('Failed to create quotation');
    }
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish} requiredMark="optional">
      <Form.Item name="clientName" label="Client Name" rules={[{ required: true, message: 'Please enter client name' }]}>
        <Input placeholder="Enter client name" size="large" />
      </Form.Item>
      <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
        <Input placeholder="client@company.com" size="large" />
      </Form.Item>
      <Form.Item name="amount" label="Amount (₹)" rules={[{ required: true }]}>
        <InputNumber style={{ width: '100%' }} size="large" min={0} formatter={v => `₹ ${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} />
      </Form.Item>
      <Form.Item name="service" label="Service Category" rules={[{ required: true }]}>
        <Select size="large" placeholder="Select service">
          <Select.Option value="web_dev">Website Development</Select.Option>
          <Select.Option value="app_dev">App Development</Select.Option>
          <Select.Option value="marketing">Digital Marketing</Select.Option>
        </Select>
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" size="large" block>Generate Quotation</Button>
      </Form.Item>
    </Form>
  );
}
```

### 3.12 Radix UI Dialog (Custom Styled)
```jsx
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function CustomDialog({ open, onOpenChange, title, children }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md z-50"
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
                <Dialog.Title className="text-lg font-semibold mb-2">{title}</Dialog.Title>
                {children}
                <Dialog.Close asChild>
                  <button className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-100" aria-label="Close">
                    <X size={16} />
                  </button>
                </Dialog.Close>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
```

### 3.13 HeroUI Tooltip & Avatar
```jsx
import { Tooltip, Avatar } from '@heroui/react';

<Tooltip content="Rajesh Sharma - Sales Manager" placement="top">
  <Avatar src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh" name="RS" size="sm" />
</Tooltip>
```

### 3.14 HeroUI Skeleton Loading
```jsx
import { Skeleton } from '@heroui/react';

function CardSkeleton() {
  return (
    <div className="flex flex-col gap-3 p-6 bg-white rounded-2xl">
      <Skeleton className="w-3/5 h-4 rounded-lg" />
      <Skeleton className="w-full h-8 rounded-lg" />
      <Skeleton className="w-4/5 h-3 rounded-lg" />
    </div>
  );
}
```

---

## 4. MIXING LIBRARIES — RECOMMENDED COMBINATIONS

### Combo A: HeroUI + Ant Design (RECOMMENDED for most dashboards)
- **HeroUI:** Buttons, Cards, Modals, Inputs, Tabs, Chips, Dropdowns, Avatars, Tooltips
- **Ant Design:** Tables (with filters/sorting/pagination), Forms, DatePickers, Layout/Sider
- **Recharts:** All charts

### Combo B: MUI + Radix (For complex enterprise apps)
- **MUI:** DataGrid, Drawer, AppBar, ThemeProvider, all Material components
- **Radix:** Accessible dialog, dropdown, tooltip primitives with custom Tailwind styling
- **Recharts:** All charts

### Combo C: Full HeroUI (For maximum visual polish)
- **HeroUI:** Every component
- **Recharts:** Charts
- Use HeroUI's built-in Table component with TanStack Table for data management

---

## 5. FULL HEROUI COMPONENT LIST (v3)

All importable from `@heroui/react`:
Accordion, Alert, AlertDialog, Autocomplete, Avatar, Badge, Breadcrumbs, Button, ButtonGroup, Calendar, Card, Checkbox, CheckboxGroup, Chip, CloseButton, ColorArea, ColorField, ColorSlider, ColorSwatch, ColorSwatchPicker, ColorPicker, ComboBox, DateField, DatePicker, DateRangePicker, Description, Disclosure, DisclosureGroup, Drawer, Dropdown, ErrorMessage, FieldError, Fieldset, Form, Input, InputGroup, InputOTP, Kbd, Label, Link, ListBox, Meter, Modal, NumberField, Pagination, Popover, ProgressBar, ProgressCircle, RadioGroup, RangeCalendar, ScrollShadow, SearchField, Select, Separator, Skeleton, Slider, Spinner, Surface, Switch, Table, Tabs, TagGroup, TextField, TextArea, TimeField, Toast, Toolbar, ToggleButton, ToggleButtonGroup, Tooltip

## 6. FULL ANT DESIGN COMPONENT LIST

**General:** Button, Typography, Icon
**Layout:** Divider, Flex, Grid, Layout, Space
**Navigation:** Anchor, Breadcrumb, Dropdown, Menu, Pagination, Steps
**Data Entry:** AutoComplete, Cascader, Checkbox, ColorPicker, DatePicker, Form, Input, InputNumber, Mentions, Radio, Rate, Select, Slider, Switch, TimePicker, Transfer, TreeSelect, Upload
**Data Display:** Avatar, Badge, Calendar, Card, Carousel, Collapse, Descriptions, Empty, Image, List, Popover, QRCode, Segmented, Statistic, Table, Tabs, Tag, Timeline, Tooltip, Tour, Tree
**Feedback:** Alert, Drawer, Message, Modal, Notification, Popconfirm, Progress, Result, Skeleton, Spin, Watermark

## 7. FULL MUI COMPONENT LIST

**Inputs:** Autocomplete, Button, ButtonGroup, Checkbox, FloatingActionButton, RadioGroup, Rating, Select, Slider, Switch, TextField, ToggleButton, TransferList
**Data Display:** Avatar, Badge, Chip, Divider, Icons, List, Table, Tooltip, Typography
**Feedback:** Alert, Backdrop, Dialog, LinearProgress, CircularProgress, Skeleton, Snackbar
**Surfaces:** Accordion, AppBar, Card, Paper
**Navigation:** BottomNavigation, Breadcrumbs, Drawer, Link, Menu, Pagination, SpeedDial, Stepper, Tabs
**Layout:** Box, Container, Grid, Stack, ImageList
**Data Grid:** DataGrid (from @mui/x-data-grid)

---

## 8. PREMIUM DESIGN PATTERNS — "ONCE IN A LIFETIME" UI (MANDATORY)

> **CRITICAL:** Every dashboard MUST implement these premium patterns. A basic, flat, boring dashboard is UNACCEPTABLE. The user must be WOWED on first sight. Follow these recipes exactly.

### 8.1 Glassmorphic Stat Cards (Use Instead of Plain Cards)
```jsx
import { Card } from '@heroui/react';
import { motion } from 'framer-motion';

const GlassmorphicStatCard = ({ icon: Icon, label, value, change, gradient }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -4, scale: 1.02 }}
    transition={{ duration: 0.3, type: 'spring', stiffness: 300 }}
  >
    <Card className="relative overflow-hidden backdrop-blur-xl bg-white/70 border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_48px_rgba(139,92,246,0.12)] transition-all duration-500">
      {/* Gradient accent strip */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient}`} />
      {/* Subtle background glow */}
      <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${gradient} opacity-[0.07] blur-2xl`} />
      <Card.Body className="p-6 relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          {change !== undefined && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className={`text-xs font-bold px-2.5 py-1 rounded-full backdrop-blur-sm ${
                change >= 0 ? 'bg-emerald-50/80 text-emerald-600' : 'bg-red-50/80 text-red-500'
              }`}
            >
              {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
            </motion.span>
          )}
        </div>
        <h3 className="text-3xl font-bold text-gray-900 tracking-tight">{value}</h3>
        <p className="text-sm text-gray-500 mt-1 font-medium">{label}</p>
      </Card.Body>
    </Card>
  </motion.div>
);

// USAGE — Always use gradient combos for visual variety:
// <GlassmorphicStatCard gradient="from-violet-500 to-purple-600" icon={Users} label="Total Customers" value="2,847" change={12.5} />
// <GlassmorphicStatCard gradient="from-blue-500 to-cyan-500" icon={TrendingUp} label="Revenue" value="₹45.2L" change={8.3} />
// <GlassmorphicStatCard gradient="from-emerald-500 to-teal-500" icon={CheckCircle} label="Completed" value="892" change={23.1} />
// <GlassmorphicStatCard gradient="from-amber-500 to-orange-500" icon={Clock} label="Pending" value="156" change={-4.2} />
```

### 8.2 Premium Color Gradients (MANDATORY — Never Use Flat Colors)
```javascript
// Use these gradient pairs for stat cards, headers, chart accents, and icon backgrounds
const premiumGradients = {
  purple:  'from-violet-500 to-purple-600',     // Primary brand accent
  blue:    'from-blue-500 to-cyan-500',          // Data / analytics
  green:   'from-emerald-500 to-teal-500',       // Success / completed
  orange:  'from-amber-500 to-orange-500',       // Warnings / pending
  pink:    'from-pink-500 to-rose-500',           // Alerts / critical
  indigo:  'from-indigo-500 to-blue-600',         // Secondary accent
  slate:   'from-slate-600 to-slate-800',         // Neutral / totals
  gold:    'from-yellow-400 to-amber-500',        // Premium / VIP
};

// For backgrounds and sections:
const sectionGradients = {
  header:    'bg-gradient-to-r from-[#111834] via-[#1e2a5e] to-[#2d1b69]',  // Dark premium header
  hero:      'bg-gradient-to-br from-violet-50 via-white to-blue-50',         // Light hero section
  sidebar:   'bg-gradient-to-b from-white to-gray-50/80',                     // Subtle sidebar
  cardGlow:  'bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5', // Card background glow
};
```

### 8.3 Animated Page Transitions (MANDATORY on Every Route)
```jsx
import { motion, AnimatePresence } from 'framer-motion';

const pageVariants = {
  initial: { opacity: 0, y: 12, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { opacity: 0, y: -8, filter: 'blur(2px)', transition: { duration: 0.2 } },
};

// Staggered children animation for card grids
const containerVariants = {
  animate: { transition: { staggerChildren: 0.06 } },
};
const itemVariants = {
  initial: { opacity: 0, y: 16, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 400, damping: 30 } },
};

// USAGE in every page component:
function OverviewPage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" variants={containerVariants} initial="initial" animate="animate">
        <motion.div variants={itemVariants}><StatCard1 /></motion.div>
        <motion.div variants={itemVariants}><StatCard2 /></motion.div>
        <motion.div variants={itemVariants}><StatCard3 /></motion.div>
        <motion.div variants={itemVariants}><StatCard4 /></motion.div>
      </motion.div>
    </motion.div>
  );
}
```

### 8.4 Premium Sidebar with Active Indicator Animation
```jsx
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

function PremiumSidebar({ collapsed, onCollapse }) {
  const location = useLocation();
  const menuItems = [/* your items */];

  return (
    <aside className={`h-screen bg-white border-r border-gray-100/80 flex flex-col transition-all duration-300 ${collapsed ? 'w-[72px]' : 'w-64'}`}>
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-gray-100/50">
        <img src="LOGO_URL" alt="Logo" className="h-8 w-8" />
        {!collapsed && <span className="ml-3 font-bold text-lg text-[#111834] tracking-tight">Dashboard</span>}
      </div>

      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.id} to={item.path}
              className={`relative flex items-center gap-3 h-11 rounded-xl px-3 text-sm font-medium transition-all duration-200
                ${isActive ? 'text-white' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}`}
            >
              {/* Animated active background */}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 shadow-[0_4px_12px_rgba(139,92,246,0.4)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <item.icon className={`w-5 h-5 relative z-10 ${isActive ? 'text-white' : ''}`} />
              {!collapsed && <span className="relative z-10 truncate">{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Collapse button */}
      <button onClick={onCollapse}
        className="mx-3 mb-4 h-10 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-all">
        {collapsed ? '→' : '← Collapse'}
      </button>
    </aside>
  );
}
```

### 8.5 Premium Chart Wrapper with Gradient Fills
```jsx
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '@heroui/react';

function PremiumAreaChart({ data, title, dataKey }) {
  return (
    <Card className="p-6 backdrop-blur-xl bg-white/80 border border-white/20">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500 mt-0.5">Last 7 days</p>
        </div>
        <div className="flex gap-2">
          {['1D', '1W', '1M', '3M'].map(period => (
            <button key={period} className="px-3 py-1.5 text-xs font-medium rounded-lg hover:bg-violet-50 hover:text-violet-600 text-gray-500 transition-all">
              {period}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="premiumGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.25} />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity={0.08} />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f1f4" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 12, boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}
            labelStyle={{ fontWeight: 600, color: '#111834' }}
          />
          <Area type="monotone" dataKey={dataKey} stroke="#8b5cf6" strokeWidth={2.5} fill="url(#premiumGradient)" dot={false} activeDot={{ r: 6, fill: '#8b5cf6', stroke: '#fff', strokeWidth: 3 }} />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
```

### 8.6 Notification Bell with Animated Badge
```jsx
import { Popover, Badge, Button, Chip } from '@heroui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell } from 'lucide-react';

function NotificationBell({ notifications = [] }) {
  const unreadCount = notifications.filter(n => !n.read).length;
  return (
    <Popover placement="bottom-end">
      <Popover.Trigger>
        <Button variant="ghost" isIconOnly className="relative">
          <Bell className="w-5 h-5 text-gray-600" />
          <AnimatePresence>
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 rounded-full text-[10px] text-white font-bold flex items-center justify-center shadow-lg"
              >
                {unreadCount}
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </Popover.Trigger>
      <Popover.Content className="w-80 p-0">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Notifications</h3>
        </div>
        <div className="max-h-72 overflow-y-auto divide-y divide-gray-50">
          {notifications.map((n, i) => (
            <div key={i} className={`p-4 hover:bg-gray-50/50 transition-colors ${!n.read ? 'bg-violet-50/30' : ''}`}>
              <p className="text-sm font-medium text-gray-800">{n.title}</p>
              <p className="text-xs text-gray-500 mt-1">{n.time}</p>
            </div>
          ))}
        </div>
      </Popover.Content>
    </Popover>
  );
}
```

### 8.7 WOW-FACTOR RULES (COMPULSORY)

Every dashboard MUST include ALL of the following:

1. **Gradient Icon Backgrounds** — NEVER use flat colored circles for stat icons. Always use `bg-gradient-to-br` with the premium gradient pairs defined above.
2. **Staggered Mount Animations** — Cards, rows, and grid items MUST appear sequentially using `staggerChildren: 0.06` with spring physics. A grid of 4 cards should cascade in, not pop in all at once.
3. **Glassmorphic Surfaces** — At least the header and stat cards MUST use `backdrop-blur-xl bg-white/70 border border-white/20` for a frosted glass effect.
4. **Active Sidebar Animation** — The sidebar active indicator MUST use `framer-motion layoutId` to smoothly animate between menu items (see pattern 8.4).
5. **Hover Micro-Interactions** — Every card MUST have `whileHover={{ y: -4, scale: 1.02 }}`. Every button MUST have a visible hover state change. Table rows MUST highlight on hover.
6. **Chart Gradient Fills** — NEVER use flat solid fills in charts. Always use `linearGradient` definitions that fade from the accent color to transparent (see pattern 8.5).
7. **Animated Number Counters** — Large metric numbers (total revenue, customer count) SHOULD animate from 0 to their value on mount using a counting animation or framer-motion.
8. **Skeleton Loading States** — While data loads, show HeroUI `<Skeleton>` components that match the exact shape of the final content. NEVER show a plain "Loading..." text.
9. **Subtle Background Patterns** — The main background should have a subtle dot grid or radial gradient, not just flat `#f8f9fc`. Example: `bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px]`
10. **Notification Badges** — Use animated badges with scale entrance (`initial={{ scale: 0 }} animate={{ scale: 1 }}`) for notification counts.
11. **Typography Hierarchy** — Use at minimum 3 font weights (400, 600, 700) and 3 sizes per page. Large bold metric numbers, medium labels, small descriptions.
12. **Color-Coded Status System** — All statuses MUST use HeroUI `<Chip>` with semantic colors: `success` (green), `warning` (amber), `danger` (red), `primary` (purple), `default` (gray).
