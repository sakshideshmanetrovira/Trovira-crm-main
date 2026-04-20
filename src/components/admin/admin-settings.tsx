'use client';

import { useEffect, useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Shield,
  Mail,
  User,
  Calendar,
  Globe,
  Building2,
} from 'lucide-react';

export function AdminSettings() {
  const { user, setUser } = useAppStore();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || 'admin',
    companyId: user?.companyId || '',
    application: 'Trovira CRM',
    version: '1.0.0',
    framework: 'Next.js 15',
    environment: 'Production',
  });

  useEffect(() => {
    setForm({
      name: user?.name || '',
      email: user?.email || '',
      role: user?.role || 'admin',
      companyId: user?.companyId || '',
      application: 'Trovira CRM',
      version: '1.0.0',
      framework: 'Next.js 15',
      environment: 'Production',
    });
  }, [user]);

  const handleSave = () => {
    if (!user) return;
    setUser({
      ...user,
      name: form.name,
      email: form.email,
      role: form.role,
      companyId: form.companyId || undefined,
    });
    setEditing(false);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Admin Profile */}
      <Card className="border-neutral-200 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Shield className="h-5 w-5 text-emerald-600" />
            Admin Profile
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 mb-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold text-xl">
                {user?.name?.charAt(0)?.toUpperCase() || 'A'}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neutral-900">{user?.name || 'Admin'}</h3>
                <p className="text-sm text-neutral-500">{user?.email || 'admin@trovira.com'}</p>
                <Badge className="mt-1 bg-emerald-100 text-emerald-700 border-emerald-200" variant="outline">
                  Administrator
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {editing ? (
                <>
                  <Button size="sm" variant="outline" onClick={() => setEditing(false)}>
                    Cancel
                  </Button>
                  <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700" onClick={handleSave}>
                    Save
                  </Button>
                </>
              ) : (
                <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700" onClick={() => setEditing(true)}>
                  Edit Settings
                </Button>
              )}
            </div>
          </div>

          <Separator className="mb-6" />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2 rounded-lg bg-neutral-50 p-4">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-neutral-400" />
                <div>
                  <p className="text-xs text-neutral-500">Full Name</p>
                  {editing ? (
                    <Input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="mt-1"
                    />
                  ) : (
                    <p className="text-sm font-medium text-neutral-900">{user?.name || 'Admin User'}</p>
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-lg bg-neutral-50 p-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-neutral-400" />
                <div>
                  <p className="text-xs text-neutral-500">Email</p>
                  {editing ? (
                    <Input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-1"
                    />
                  ) : (
                    <p className="text-sm font-medium text-neutral-900">{user?.email || 'admin@trovira.com'}</p>
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-lg bg-neutral-50 p-4">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-neutral-400" />
                <div>
                  <p className="text-xs text-neutral-500">Role</p>
                  {editing ? (
                    <Input
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      className="mt-1"
                    />
                  ) : (
                    <p className="text-sm font-medium text-neutral-900">{user?.role === 'admin' ? 'Administrator' : 'Client'}</p>
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-lg bg-neutral-50 p-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-neutral-400" />
                <div>
                  <p className="text-xs text-neutral-500">Company ID</p>
                  {editing ? (
                    <Input
                      value={form.companyId}
                      onChange={(e) => setForm({ ...form, companyId: e.target.value })}
                      className="mt-1 font-mono"
                    />
                  ) : (
                    <p className="text-sm font-mono text-neutral-900">{user?.companyId || 'N/A'}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Platform Info */}
      <Card className="border-neutral-200 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Building2 className="h-5 w-5 text-emerald-600" />
            Platform Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2 rounded-lg bg-neutral-50 p-4">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-neutral-400" />
                <div>
                  <p className="text-xs text-neutral-500">Application</p>
                  {editing ? (
                    <Input
                      value={form.application}
                      onChange={(e) => setForm({ ...form, application: e.target.value })}
                      className="mt-1"
                    />
                  ) : (
                    <p className="text-sm font-medium text-neutral-900">{form.application}</p>
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-lg bg-neutral-50 p-4">
              <div className="flex items-center gap-3">
                <Building2 className="h-5 w-5 text-neutral-400" />
                <div>
                  <p className="text-xs text-neutral-500">Version</p>
                  {editing ? (
                    <Input
                      value={form.version}
                      onChange={(e) => setForm({ ...form, version: e.target.value })}
                      className="mt-1"
                    />
                  ) : (
                    <p className="text-sm font-medium text-neutral-900">{form.version}</p>
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-lg bg-neutral-50 p-4">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-neutral-400" />
                <div>
                  <p className="text-xs text-neutral-500">Framework</p>
                  {editing ? (
                    <Input
                      value={form.framework}
                      onChange={(e) => setForm({ ...form, framework: e.target.value })}
                      className="mt-1"
                    />
                  ) : (
                    <p className="text-sm font-medium text-neutral-900">{form.framework}</p>
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-lg bg-neutral-50 p-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-neutral-400" />
                <div>
                  <p className="text-xs text-neutral-500">Environment</p>
                  {editing ? (
                    <Input
                      value={form.environment}
                      onChange={(e) => setForm({ ...form, environment: e.target.value })}
                      className="mt-1"
                    />
                  ) : (
                    <p className="text-sm font-medium text-neutral-900">{form.environment}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
            <h4 className="text-sm font-semibold text-emerald-800 mb-2">About Trovira CRM</h4>
            <p className="text-sm text-emerald-700 leading-relaxed">
              Trovira CRM is a comprehensive customer relationship management platform designed
              for businesses of all sizes. Manage leads, track follow-ups, monitor subscriptions,
              and streamline your sales pipeline — all in one place.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
