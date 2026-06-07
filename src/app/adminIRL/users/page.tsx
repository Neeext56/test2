"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Edit3, Trash2, Plus } from "lucide-react";
import { StatusToggle } from "@/components/status-toggle";
import { fetcher } from "@/lib/fetcher";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { LoadingSpinner } from "@/components/loading-spinner";
import toast from "react-hot-toast";

const fetchUsers = async (search: string, status: string) => {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (status) params.set("status", status);
  return fetcher<{ summary: any; users: any[] }>(`/api/admin/users?${params.toString()}`);
};

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [amount, setAmount] = useState<number>(0);
  const [assetName, setAssetName] = useState("USD");
  const [actionType, setActionType] = useState<"set" | "add" | "remove">("set");
  const queryClient = useQueryClient();

  const queryKey = useMemo(() => ["adminUsers", search, status], [search, status]);
  const { data, isLoading, error } = useQuery({ queryKey, queryFn: () => fetchUsers(search, status) });

  const updateFundsMutation = useMutation({
    mutationFn: async ({ userId, body }: { userId: string; body: any }) =>
      fetcher(`/api/admin/users/${userId}/funds`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      toast.success("Funds updated successfully.");
      setIsModalOpen(false);
    },
    onError: () => toast.error("Unable to update funds."),
  });

  const statusMutation = useMutation({
    mutationFn: async ({ userId, status }: { userId: string; status: string }) =>
      fetcher(`/api/admin/users/${userId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      toast.success("User status updated.");
    },
    onError: (error: Error) => toast.error(error.message || "Status update failed."),
  });

  const deleteMutation = useMutation({
    mutationFn: async (userId: string) =>
      fetcher(`/api/admin/users/${userId}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      toast.success("User deleted.");
    },
    onError: () => toast.error("Delete failed."),
  });

  function openEditFunds(user: any) {
    setSelectedUser(user);
    setAmount(0);
    setAssetName("USD");
    setActionType("set");
    setIsModalOpen(true);
  }

  function handleStatusToggle(user: any, nextActive: boolean) {
    if (user.role === "ADMIN") {
      toast.error("Admin accounts cannot be disabled.");
      return;
    }

    const nextStatus = nextActive ? "ACTIVE" : "DISABLED";
    if (!nextActive && !window.confirm(`Disable ${user.name}'s account? They will not be able to log in.`)) {
      return;
    }

    statusMutation.mutate({ userId: user.id, status: nextStatus });
  }

  async function handleFundsSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedUser) return;

    updateFundsMutation.mutate({
      userId: selectedUser.id,
      body: { amount, assetName, action: actionType },
    });
  }

  if (isLoading) return <LoadingSpinner />;
  if (error) return <p className="p-8 text-center text-red-500">Failed to load users.</p>;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Users</CardTitle>
            <CardDescription>Search and manage platform users</CardDescription>
          </CardHeader>
          <div className="mt-6 space-y-4">
            <Input placeholder="Search users" value={search} onChange={(event) => setSearch(event.target.value)} />
            <select
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="">All statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="DISABLED">Disabled</option>
            </select>
          </div>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
            <CardDescription>Top user management events</CardDescription>
          </CardHeader>
          <div className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-300">
            <p>Fund edits and account status changes are tracked in the audit log.</p>
            <p>Only admins can manage user balances and access.</p>
          </div>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Quick actions</CardTitle>
            <CardDescription>Fast admin controls</CardDescription>
          </CardHeader>
          <div className="mt-6 space-y-4">
            <Button onClick={() => toast.success("Select a user row to manage funds.")}>Open a user action</Button>
            <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-900">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Tip</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">Use the edit button to assign a custom asset value in any currency or token.</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <CardTitle>User Management</CardTitle>
              <CardDescription>Admins can update funds, toggle access, and delete accounts.</CardDescription>
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-2 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <Plus className="h-4 w-4" /> Add custom asset values
            </div>
          </div>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700 dark:divide-slate-800 dark:text-slate-200">
            <thead className="bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-slate-200">
              <tr>
                <th className="px-4 py-4">User</th>
                <th className="px-4 py-4">Email</th>
                <th className="px-4 py-4">Phone</th>
                <th className="px-4 py-4">Funds</th>
                <th className="px-4 py-4">Registered</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {data?.users.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-4 font-medium text-slate-900 dark:text-white">{user.name}</td>
                  <td className="px-4 py-4">{user.email}</td>
                  <td className="px-4 py-4">{user.phone || "—"}</td>
                  <td className="px-4 py-4">
                    {user.assets.map((asset: any) => (
                      <div key={asset.id}>{Number(asset.amount).toLocaleString("en-US")} {asset.assetName}</div>
                    ))}
                  </td>
                  <td className="px-4 py-4">{new Date(user.createdAt).toLocaleDateString("en-US")}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <StatusToggle
                        active={user.status === "ACTIVE"}
                        disabled={user.role === "ADMIN" || statusMutation.isPending}
                        onChange={(nextActive) => handleStatusToggle(user, nextActive)}
                        label={`Toggle ${user.name} account status`}
                      />
                      <Badge variant={user.status === "ACTIVE" ? "active" : "disabled"}>{user.status}</Badge>
                    </div>
                  </td>
                  <td className="px-4 py-4 space-x-2">
                    <Button size="sm" variant="secondary" onClick={() => openEditFunds(user)}>
                      <Edit3 className="mr-2 h-4 w-4" /> Edit Funds
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      disabled={user.role === "ADMIN"}
                      onClick={() => {
                        if (window.confirm(`Delete ${user.name}'s account? This cannot be undone.`)) {
                          deleteMutation.mutate(user.id);
                        }
                      }}
                    >
                      <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {isModalOpen && selectedUser ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
          <div className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-2xl dark:bg-slate-950">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Edit Funds for {selectedUser.name}</h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Set a custom balance or adjust the existing token amount.</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Email: {selectedUser.email}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Phone: {selectedUser.phone || "N/A"}</p>
              </div>
              <button
                className="rounded-2xl border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-100 dark:hover:bg-slate-900"
                onClick={() => setIsModalOpen(false)}
              >
                Close
              </button>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleFundsSubmit}>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Amount</label>
                <Input type="number" value={amount} onChange={(event) => setAmount(Number(event.target.value))} placeholder="100000" required />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Asset Name</label>
                <Input value={assetName} onChange={(event) => setAssetName(event.target.value)} placeholder="USD" required />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Action</label>
                <div className="flex flex-wrap gap-2">
                  {(["set", "add", "remove"] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={`rounded-full px-4 py-2 text-sm font-medium transition ${actionType === type ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950" : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"}`}
                      onClick={() => setActionType(type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-4">
                <Button type="submit" disabled={updateFundsMutation.status === "pending"}>Save Funds</Button>
                <Button variant="secondary" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
