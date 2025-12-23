import React, { useEffect, useState } from 'react';
import api from '../../lib/apiClient.js';

const UserManagement = () => {
  const [users, setUsers] = useState([]);

  const load = async () => {
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data);
    } catch {
      setUsers([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const toggleActive = async (user) => {
    await api.put(`/admin/users/${user._id}/status`, { isActive: !user.isActive });
    load();
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold tracking-tight">User management</h2>
      <div className="glass-panel p-4 card-3d text-xs">
        <table className="w-full text-left">
          <thead className="text-[10px] uppercase tracking-[0.16em] text-slate-500 border-b border-slate-800">
            <tr>
              <th className="py-2">Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-b border-slate-900/60 last:border-0">
                <td className="py-2 text-slate-100">{u.name}</td>
                <td className="text-slate-400">{u.email}</td>
                <td className="capitalize text-slate-300">{u.role}</td>
                <td>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] ${
                      u.isActive
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}
                  >
                    <span className="inline-flex h-1.5 w-1.5 rounded-full bg-current" />
                    {u.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="text-right">
                  <button
                    onClick={() => toggleActive(u)}
                    className="rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-100 px-3 py-1 text-[11px]"
                  >
                    {u.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;
