import { useState } from 'react';
import { 
  User,
  Building,
  CreditCard,
  Mail,
  Shield,
  Settings as SettingsIcon,
  Info,
  Save,
  Eye,
  EyeOff
} from 'lucide-react';
import { Header } from '../components/header';
import { Sidebar } from '../components/sidebar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';
import { Textarea } from '../components/ui/textarea';
import { Switch } from '../components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('account');
  const [showPassword, setShowPassword] = useState(false);

  const menuItems = [
    { id: 'account', label: 'Account Settings', icon: User },
    { id: 'app', label: 'App Configuration', icon: Building },
    { id: 'payment', label: 'Payment Settings', icon: CreditCard },
    { id: 'email', label: 'Email & Notifications', icon: Mail },
    { id: 'security', label: 'Security & Access', icon: Shield },
    { id: 'system', label: 'System Preferences', icon: SettingsIcon },
    { id: 'about', label: 'About & Legal', icon: Info },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <Header />
      
      <div className="flex">
        <Sidebar activePath="/settings" />
        
        <main className="flex-1 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Settings</h2>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Sidebar */}
            <div className="lg:col-span-1">
              <Card className="p-4 bg-white border-gray-200">
                <nav className="space-y-2">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                          activeTab === item.id
                            ? 'bg-blue-50 text-[#0066CC] font-medium'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="text-sm">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Account Settings */}
              {activeTab === 'account' && (
                <>
                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Admin Profile</h3>
                    <div className="flex items-start gap-6 mb-6">
                      <div className="w-24 h-24 bg-gradient-to-br from-[#0066CC] to-[#FF6B35] rounded-full flex items-center justify-center text-white text-3xl font-bold">
                        A
                      </div>
                      <div className="flex-1">
                        <Button variant="outline" className="border-gray-300 mb-2">
                          Change Avatar
                        </Button>
                        <p className="text-sm text-gray-600">JPG, PNG or GIF. Max size 2MB</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Full Name</label>
                        <Input defaultValue="Admin User" className="border-gray-300" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Email</label>
                        <Input defaultValue="admin@flutterservices.com" type="email" className="border-gray-300" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Phone</label>
                        <Input defaultValue="+1 234 567 8900" className="border-gray-300" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Role</label>
                        <Input defaultValue="Super Admin" disabled className="border-gray-300 bg-gray-50" />
                      </div>
                    </div>
                    <Button className="mt-6 bg-[#0066CC] hover:bg-[#0052A3]">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </Card>

                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Company Information</h3>
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">App Name</label>
                        <Input defaultValue="Flutter Services" className="border-gray-300" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Description</label>
                        <Textarea
                          defaultValue="Professional home services at your fingertips"
                          className="border-gray-300"
                          rows={3}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">Support Email</label>
                          <Input defaultValue="support@flutterservices.com" className="border-gray-300" />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">Support Phone</label>
                          <Input defaultValue="+1 234 567 8900" className="border-gray-300" />
                        </div>
                      </div>
                    </div>
                    <Button className="mt-6 bg-[#0066CC] hover:bg-[#0052A3]">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </Card>

                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Admin Team</h3>
                    <Table>
                      <TableHeader>
                        <TableRow className="border-gray-200">
                          <TableHead className="font-semibold text-gray-700">Name</TableHead>
                          <TableHead className="font-semibold text-gray-700">Email</TableHead>
                          <TableHead className="font-semibold text-gray-700">Role</TableHead>
                          <TableHead className="font-semibold text-gray-700">Last Login</TableHead>
                          <TableHead className="font-semibold text-gray-700">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow className="border-gray-200">
                          <TableCell className="font-medium text-gray-900">Admin User</TableCell>
                          <TableCell className="text-gray-700">admin@flutterservices.com</TableCell>
                          <TableCell className="text-gray-700">Super Admin</TableCell>
                          <TableCell className="text-gray-700">2026-03-29</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50">
                              Edit
                            </Button>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                    <Button variant="outline" className="mt-4 border-gray-300">
                      Add New Admin
                    </Button>
                  </Card>
                </>
              )}

              {/* App Configuration */}
              {activeTab === 'app' && (
                <>
                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Categories</h3>
                    <Table>
                      <TableHeader>
                        <TableRow className="border-gray-200">
                          <TableHead className="font-semibold text-gray-700">Name</TableHead>
                          <TableHead className="font-semibold text-gray-700">Icon</TableHead>
                          <TableHead className="font-semibold text-gray-700">Status</TableHead>
                          <TableHead className="font-semibold text-gray-700">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {['Plumbing', 'Cleaning', 'Electrical', 'Painting', 'Carpentry'].map((category) => (
                          <TableRow key={category} className="border-gray-200">
                            <TableCell className="font-medium text-gray-900">{category}</TableCell>
                            <TableCell>🔧</TableCell>
                            <TableCell>
                              <Switch defaultChecked />
                            </TableCell>
                            <TableCell>
                              <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50">
                                Edit
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <Button variant="outline" className="mt-4 border-gray-300">
                      Add New Category
                    </Button>
                  </Card>

                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Commission Settings</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                          Commission Percentage (%)
                        </label>
                        <Input type="number" defaultValue="15" className="border-gray-300" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Fixed Fee ($)</label>
                        <Input type="number" defaultValue="5" className="border-gray-300" />
                      </div>
                    </div>
                    <Button className="mt-6 bg-[#0066CC] hover:bg-[#0052A3]">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </Card>

                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Feature Toggles</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">User Registration</p>
                          <p className="text-sm text-gray-600">Allow new users to register</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">Provider Registration</p>
                          <p className="text-sm text-gray-600">Allow new providers to register</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">Maintenance Mode</p>
                          <p className="text-sm text-gray-600">Put the app in maintenance mode</p>
                        </div>
                        <Switch />
                      </div>
                    </div>
                  </Card>
                </>
              )}

              {/* Payment Settings */}
              {activeTab === 'payment' && (
                <>
                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Gateway Configuration</h3>
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-3">Stripe</h4>
                        <div className="space-y-3">
                          <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">
                              Publishable Key
                            </label>
                            <div className="relative">
                              <Input
                                type={showPassword ? 'text' : 'password'}
                                defaultValue="pk_test_xxxxxxxxxxxx"
                                className="border-gray-300 pr-10"
                              />
                              <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2"
                              >
                                {showPassword ? (
                                  <EyeOff className="w-4 h-4 text-gray-400" />
                                ) : (
                                  <Eye className="w-4 h-4 text-gray-400" />
                                )}
                              </button>
                            </div>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">Secret Key</label>
                            <Input
                              type="password"
                              defaultValue="sk_test_xxxxxxxxxxxx"
                              className="border-gray-300"
                            />
                          </div>
                          <div className="flex items-center gap-2">
                            <Switch defaultChecked />
                            <label className="text-sm text-gray-700">Test Mode</label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Button className="mt-6 bg-[#0066CC] hover:bg-[#0052A3]">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </Card>

                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Booking Settings</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                          Minimum Booking Amount ($)
                        </label>
                        <Input type="number" defaultValue="50" className="border-gray-300" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                          Maximum Commission Cap ($)
                        </label>
                        <Input type="number" defaultValue="100" className="border-gray-300" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                          Settlement Frequency
                        </label>
                        <Select defaultValue="weekly">
                          <SelectTrigger className="border-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="daily">Daily</SelectItem>
                            <SelectItem value="weekly">Weekly</SelectItem>
                            <SelectItem value="biweekly">Bi-weekly</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <Button className="mt-6 bg-[#0066CC] hover:bg-[#0052A3]">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </Card>
                </>
              )}

              {/* Email & Notifications */}
              {activeTab === 'email' && (
                <>
                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">SMTP Configuration</h3>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">SMTP Server</label>
                          <Input defaultValue="smtp.gmail.com" className="border-gray-300" />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">Port</label>
                          <Input defaultValue="587" className="border-gray-300" />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Username</label>
                        <Input defaultValue="noreply@flutterservices.com" className="border-gray-300" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Password</label>
                        <Input type="password" className="border-gray-300" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">From Email</label>
                        <Input defaultValue="noreply@flutterservices.com" className="border-gray-300" />
                      </div>
                    </div>
                    <div className="flex gap-3 mt-6">
                      <Button className="bg-[#0066CC] hover:bg-[#0052A3]">
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </Button>
                      <Button variant="outline" className="border-gray-300">
                        Test Email
                      </Button>
                    </div>
                  </Card>

                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Settings</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">Email Notifications</p>
                          <p className="text-sm text-gray-600">Send notifications via email</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">SMS Notifications</p>
                          <p className="text-sm text-gray-600">Send notifications via SMS</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">Push Notifications</p>
                          <p className="text-sm text-gray-600">Send mobile push notifications</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">In-App Notifications</p>
                          <p className="text-sm text-gray-600">Show notifications in the app</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </Card>
                </>
              )}

              {/* Security & Access */}
              {activeTab === 'security' && (
                <>
                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Change Password</h3>
                    <div className="space-y-4 max-w-md">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                          Current Password
                        </label>
                        <Input type="password" className="border-gray-300" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">New Password</label>
                        <Input type="password" className="border-gray-300" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                          Confirm New Password
                        </label>
                        <Input type="password" className="border-gray-300" />
                      </div>
                    </div>
                    <Button className="mt-6 bg-[#0066CC] hover:bg-[#0052A3]">
                      Change Password
                    </Button>
                  </Card>

                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Two-Factor Authentication
                    </h3>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="font-medium text-gray-900">Enable 2FA</p>
                        <p className="text-sm text-gray-600">Add an extra layer of security</p>
                      </div>
                      <Switch />
                    </div>
                  </Card>

                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Sessions</h3>
                    <Table>
                      <TableHeader>
                        <TableRow className="border-gray-200">
                          <TableHead className="font-semibold text-gray-700">Device</TableHead>
                          <TableHead className="font-semibold text-gray-700">IP Address</TableHead>
                          <TableHead className="font-semibold text-gray-700">Location</TableHead>
                          <TableHead className="font-semibold text-gray-700">Last Active</TableHead>
                          <TableHead className="font-semibold text-gray-700">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow className="border-gray-200">
                          <TableCell className="font-medium text-gray-900">Chrome - Windows</TableCell>
                          <TableCell className="text-gray-700">192.168.1.1</TableCell>
                          <TableCell className="text-gray-700">New York, US</TableCell>
                          <TableCell className="text-gray-700">Active now</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50">
                              Logout
                            </Button>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </Card>
                </>
              )}

              {/* System Preferences */}
              {activeTab === 'system' && (
                <Card className="p-6 bg-white border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">System Preferences</h3>
                  <div className="space-y-4 max-w-md">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Language</label>
                      <Select defaultValue="en">
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Spanish</SelectItem>
                          <SelectItem value="fr">French</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Time Zone</label>
                      <Select defaultValue="est">
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="est">Eastern Time (EST)</SelectItem>
                          <SelectItem value="pst">Pacific Time (PST)</SelectItem>
                          <SelectItem value="cst">Central Time (CST)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Date Format</label>
                      <Select defaultValue="mmddyyyy">
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mmddyyyy">MM/DD/YYYY</SelectItem>
                          <SelectItem value="ddmmyyyy">DD/MM/YYYY</SelectItem>
                          <SelectItem value="yyyymmdd">YYYY-MM-DD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Currency</label>
                      <Select defaultValue="usd">
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="usd">USD ($)</SelectItem>
                          <SelectItem value="eur">EUR (€)</SelectItem>
                          <SelectItem value="gbp">GBP (£)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">Dark Mode</p>
                        <p className="text-sm text-gray-600">Enable dark theme</p>
                      </div>
                      <Switch />
                    </div>
                  </div>
                  <Button className="mt-6 bg-[#0066CC] hover:bg-[#0052A3]">
                    <Save className="w-4 h-4 mr-2" />
                    Save Preferences
                  </Button>
                </Card>
              )}

              {/* About & Legal */}
              {activeTab === 'about' && (
                <>
                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Information</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between py-2 border-b border-gray-200">
                        <span className="text-gray-600">App Version</span>
                        <span className="font-medium text-gray-900">2.0.1</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-200">
                        <span className="text-gray-600">Build Number</span>
                        <span className="font-medium text-gray-900">20240329</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-200">
                        <span className="text-gray-600">Release Date</span>
                        <span className="font-medium text-gray-900">March 29, 2026</span>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Legal & Documentation</h3>
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start border-gray-300">
                        Terms of Service
                      </Button>
                      <Button variant="outline" className="w-full justify-start border-gray-300">
                        Privacy Policy
                      </Button>
                      <Button variant="outline" className="w-full justify-start border-gray-300">
                        Contact Support
                      </Button>
                    </div>
                  </Card>
                </>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
