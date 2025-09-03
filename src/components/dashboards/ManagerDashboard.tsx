import React, { useState, useEffect } from "react";
import {
  BarChart3,
  DollarSign,
  Package,
  Users,
  TrendingUp,
  AlertTriangle,
  Settings,
  MessageSquare,
  Briefcase,
} from "lucide-react";
import { managerController } from "../../controllers/ManagerController";
import {
  Room,
  Staff,
  InventoryItem,
  HousekeepingTask,
} from "../../models/Database";

export const ManagerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState("analytics");
  const [rooms, setRooms] = useState<Room[]>([]);
  const [staff, setStaff] = useState<Staff[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [housekeepingTasks, setHousekeepingTasks] = useState<
    HousekeepingTask[]
  >([]);
  const [occupancyReport, setOccupancyReport] = useState<any>({});
  const [revenueReport, setRevenueReport] = useState<any>({});
  const [lowStockItems, setLowStockItems] = useState<InventoryItem[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setRooms(managerController.getAllRooms());
    setStaff(managerController.getAllStaff());
    setInventory(managerController.getInventory());
    setHousekeepingTasks(managerController.getHousekeepingTasks());
    setOccupancyReport(managerController.getOccupancyReport());
    setRevenueReport(managerController.getRevenueReport());
    setLowStockItems(managerController.getLowStockItems());
  };

  const handleUpdateTariff = (roomId: string, newTariff: string) => {
    const tariff = parseFloat(newTariff);
    if (tariff && tariff > 0) {
      if (managerController.updateRoomTariff(roomId, tariff)) {
        alert("Room tariff updated successfully!");
        loadData();
      }
    }
  };

  const handleOrderSupplies = (itemId: string, quantity: string) => {
    const qty = parseInt(quantity);
    if (qty && qty > 0) {
      if (managerController.orderSupplies(itemId, qty)) {
        alert("Supplies ordered successfully!");
        loadData();
      }
    }
  };

  const handleAssignTask = (roomId: string, staffId: string, type: string) => {
    const deadline = new Date();
    deadline.setDate(deadline.getDate() + 1);
    if (
      managerController.assignHousekeepingTask(
        roomId,
        staffId,
        type,
        deadline.toISOString()
      )
    ) {
      alert("Task assigned successfully!");
      loadData();
    }
  };

  const handleSendAnnouncement = (message: string, targetRole: string) => {
    if (message.trim()) {
      if (
        managerController.createAnnouncement(message, targetRole || undefined)
      ) {
        alert("Announcement sent successfully!");
      }
    }
  };

  const metricItems = [
    {
      label: "Total Revenue",
      value: `$${revenueReport.totalRevenue || 0}`,
      icon: DollarSign,
      color: "green",
    },
    {
      label: "Occupancy Rate",
      value: `${occupancyReport.occupancyRate || 0}%`,
      icon: TrendingUp,
      color: "blue",
    },
    { label: "Total Staff", value: staff.length, icon: Users, color: "purple" },
    {
      label: "Low Stock Items",
      value: lowStockItems.length,
      icon: AlertTriangle,
      color: "red",
    },
  ];

  const getStatusClass = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-500/20 text-green-300";
      case "occupied":
        return "bg-blue-500/20 text-blue-300";
      case "maintenance":
        return "bg-yellow-500/20 text-yellow-300";
      case "pending":
        return "bg-yellow-500/20 text-yellow-300";
      case "in-progress":
        return "bg-blue-500/20 text-blue-300";
      case "completed":
        return "bg-green-500/20 text-green-300";
      default:
        return "bg-slate-500/20 text-slate-300";
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 md:p-8 border border-white/20">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
              Manager Hub
            </h1>
            <p className="text-slate-300 font-light">
              Analytics, operations, and strategic oversight.
            </p>
          </div>
          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-4 rounded-full shadow-lg hidden sm:flex">
            <Briefcase className="h-8 w-8 text-white" />
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricItems.map((item) => (
          <div
            key={item.label}
            className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10"
          >
            <div className="flex items-center space-x-4">
              <div className={`bg-${item.color}-500/20 p-3 rounded-lg`}>
                <item.icon className={`h-6 w-6 text-${item.color}-300`} />
              </div>
              <div>
                <p className="text-sm text-slate-400">{item.label}</p>
                <p className="text-2xl font-bold text-white">{item.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white/5 backdrop-blur-sm p-1.5 rounded-xl flex-wrap flex border border-white/10">
        {[
          { id: "analytics", label: "Analytics", icon: BarChart3 },
          { id: "rooms", label: "Room Pricing", icon: Settings },
          { id: "inventory", label: "Inventory", icon: Package },
          { id: "staff", label: "Staff & Tasks", icon: Users },
          { id: "announcements", label: "Announcements", icon: MessageSquare },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-grow flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-semibold transition-all duration-300 text-sm ${
              activeTab === tab.id
                ? "bg-white/10 shadow-md text-cyan-300"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <tab.icon className="h-4 w-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {activeTab === "analytics" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <BarChart3 className="h-5 w-5 text-cyan-300 mr-2" />
                Occupancy Analytics
              </h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Total Rooms:</span>
                  <span className="font-semibold text-white text-lg">
                    {occupancyReport.totalRooms || 0}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Occupied:</span>
                  <span className="font-semibold text-blue-300 text-lg">
                    {occupancyReport.occupiedRooms || 0}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Available:</span>
                  <span className="font-semibold text-green-300 text-lg">
                    {occupancyReport.availableRooms || 0}
                  </span>
                </div>
                <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                  <span className="text-slate-300 font-bold">
                    Occupancy Rate:
                  </span>
                  <span className="font-bold text-cyan-300 text-2xl">
                    {occupancyReport.occupancyRate || 0}%
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <DollarSign className="h-5 w-5 text-green-300 mr-2" />
                Revenue Analytics
              </h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Paid Invoices:</span>
                  <span className="font-semibold text-lg">
                    {revenueReport.paidInvoices || 0}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Pending Payments:</span>
                  <span className="font-semibold text-yellow-300 text-lg">
                    {revenueReport.pendingPayments || 0}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Average Booking Value:</span>
                  <span className="font-semibold text-purple-300 text-lg">
                    ${revenueReport.averageBookingValue || 0}
                  </span>
                </div>
                <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                  <span className="text-slate-300 font-bold">
                    Total Revenue:
                  </span>
                  <span className="font-bold text-green-300 text-2xl">
                    ${revenueReport.totalRevenue || 0}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "rooms" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <div
                key={room.room_id}
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-lg text-white">
                      {room.room_id}
                    </h4>
                    <p className="text-sm text-slate-300 capitalize">
                      {room.type}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(
                      room.status
                    )}`}
                  >
                    {room.status}
                  </span>
                </div>
                <p className="text-2xl font-bold text-cyan-400 mb-4">
                  ${room.tariff}
                  <span className="text-sm text-slate-400 font-normal">
                    /night
                  </span>
                </p>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    placeholder="New tariff"
                    className="flex-1 px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 text-sm"
                    onKeyPress={(e) =>
                      e.key === "Enter" &&
                      handleUpdateTariff(
                        room.room_id,
                        (e.target as HTMLInputElement).value
                      )
                    }
                  />
                  <button
                    onClick={(e) =>
                      handleUpdateTariff(
                        room.room_id,
                        (
                          e.currentTarget
                            .previousElementSibling as HTMLInputElement
                        ).value
                      )
                    }
                    className="bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Update
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "inventory" && (
          <div className="space-y-6">
            {lowStockItems.length > 0 && (
              <div className="bg-red-500/20 border border-red-500/30 text-red-300 px-4 py-3 rounded-xl text-sm flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5" />
                <span>
                  {lowStockItems.length} item(s) are below reorder level.
                </span>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {inventory.map((item) => (
                <div
                  key={item.item_id}
                  className={`rounded-2xl p-4 border ${
                    item.quantity <= item.reorder_level
                      ? "bg-red-500/10 border-red-500/30"
                      : "bg-white/5 border-white/10"
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold text-white">{item.name}</h4>
                    {item.quantity <= item.reorder_level && (
                      <AlertTriangle className="h-4 w-4 text-red-300" />
                    )}
                  </div>
                  <p className="text-sm text-slate-300">
                    In Stock:{" "}
                    <span className="font-bold text-lg text-white">
                      {item.quantity}
                    </span>
                  </p>
                  <p className="text-xs text-slate-400">
                    Reorder at: {item.reorder_level}
                  </p>
                  <div className="flex space-x-2 mt-4">
                    <input
                      type="number"
                      placeholder="Qty"
                      className="w-1/2 px-2 py-1 bg-white/5 border border-white/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 text-sm"
                      onKeyPress={(e) =>
                        e.key === "Enter" &&
                        handleOrderSupplies(
                          item.item_id,
                          (e.target as HTMLInputElement).value
                        )
                      }
                    />
                    <button
                      onClick={(e) =>
                        handleOrderSupplies(
                          item.item_id,
                          (
                            e.currentTarget
                              .previousElementSibling as HTMLInputElement
                          ).value
                        )
                      }
                      className="w-1/2 bg-green-500/20 text-green-300 hover:bg-green-500/30 px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                    >
                      Order
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "staff" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <h3 className="text-xl font-semibold text-white">Staff Roster</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {staff.map((member) => (
                  <div
                    key={member.staff_id}
                    className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10"
                  >
                    <div className="flex items-center mb-3">
                      <div className="bg-purple-500/20 p-2 rounded-lg mr-3">
                        <Users className="h-4 w-4 text-purple-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">
                          {member.name}
                        </h4>
                        <p className="text-sm text-slate-300 capitalize">
                          {member.role}
                        </p>
                      </div>
                    </div>
                    {member.role === "housekeeper" && (
                      <select
                        onChange={(e) => {
                          const [roomId, taskType] = e.target.value.split("|");
                          if (roomId)
                            handleAssignTask(roomId, member.staff_id, taskType);
                          e.target.value = "";
                        }}
                        className="w-full mt-2 px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-1 focus:ring-cyan-400/50"
                      >
                        <option value="">Assign Housekeeping Task...</option>
                        {rooms
                          .filter((r) => r.housekeeping_status === "dirty")
                          .map((room) => (
                            <option
                              key={`${room.room_id}-clean`}
                              value={`${room.room_id}|cleaning`}
                            >
                              Clean Room {room.room_id}
                            </option>
                          ))}
                        {rooms
                          .filter((r) => r.status === "maintenance")
                          .map((room) => (
                            <option
                              key={`${room.room_id}-maint`}
                              value={`${room.room_id}|maintenance`}
                            >
                              Maintenance for {room.room_id}
                            </option>
                          ))}
                      </select>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold text-white mb-4">
                Active Tasks
              </h3>
              {housekeepingTasks.length === 0 ? (
                <p className="text-slate-400 text-center py-4">
                  No active housekeeping tasks.
                </p>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                  {housekeepingTasks.map((task) => (
                    <div
                      key={task.task_id}
                      className="border-l-2 border-cyan-400 pl-3"
                    >
                      <div className="flex justify-between items-center">
                        <p className="font-medium text-white">
                          Room {task.room_id}
                        </p>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusClass(
                            task.status
                          )}`}
                        >
                          {task.status}
                        </span>
                      </div>
                      <p className="text-sm text-slate-300 capitalize">
                        {task.type}
                      </p>
                      <p className="text-xs text-slate-400">
                        Assigned:{" "}
                        {staff.find((s) => s.staff_id === task.staff_id)
                          ?.name || "N/A"}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "announcements" && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">
                Send Announcement
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Target Role
                  </label>
                  <select
                    id="targetRole"
                    className="block w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                  >
                    <option value="">All Staff</option>
                    <option value="receptionist">Receptionists</option>
                    <option value="housekeeper">Housekeepers</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="block w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                    placeholder="Type your message here..."
                  ></textarea>
                </div>
                <button
                  onClick={() => {
                    const msg = (
                      document.getElementById("message") as HTMLTextAreaElement
                    ).value;
                    const role = (
                      document.getElementById("targetRole") as HTMLSelectElement
                    ).value;
                    handleSendAnnouncement(msg, role);
                    (
                      document.getElementById("message") as HTMLTextAreaElement
                    ).value = "";
                  }}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-xl"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// import React, { useState, useEffect } from 'react';
// import { BarChart3, DollarSign, Package, Users, TrendingUp, AlertTriangle, Settings, MessageSquare } from 'lucide-react';
// import { managerController } from '../../controllers/ManagerController';
// import { Room, Staff, InventoryItem, HousekeepingTask } from '../../models/Database';

// export const ManagerDashboard: React.FC = () => {
//   const [activeTab, setActiveTab] = useState('analytics');
//   const [rooms, setRooms] = useState<Room[]>([]);
//   const [staff, setStaff] = useState<Staff[]>([]);
//   const [inventory, setInventory] = useState<InventoryItem[]>([]);
//   const [housekeepingTasks, setHousekeepingTasks] = useState<HousekeepingTask[]>([]);
//   const [occupancyReport, setOccupancyReport] = useState<any>({});
//   const [revenueReport, setRevenueReport] = useState<any>({});
//   const [lowStockItems, setLowStockItems] = useState<InventoryItem[]>([]);

//   useEffect(() => {
//     loadData();
//   }, []);

//   const loadData = () => {
//     setRooms(managerController.getAllRooms());
//     setStaff(managerController.getAllStaff());
//     setInventory(managerController.getInventory());
//     setHousekeepingTasks(managerController.getHousekeepingTasks());
//     setOccupancyReport(managerController.getOccupancyReport());
//     setRevenueReport(managerController.getRevenueReport());
//     setLowStockItems(managerController.getLowStockItems());
//   };

//   const handleUpdateTariff = (roomId: string, newTariff: string) => {
//     const tariff = parseFloat(newTariff);
//     if (tariff && tariff > 0) {
//       const success = managerController.updateRoomTariff(roomId, tariff);
//       if (success) {
//         alert('Room tariff updated successfully!');
//         loadData();
//       }
//     }
//   };

//   const handleOrderSupplies = (itemId: string, quantity: string) => {
//     const qty = parseInt(quantity);
//     if (qty && qty > 0) {
//       const success = managerController.orderSupplies(itemId, qty);
//       if (success) {
//         alert('Supplies ordered successfully!');
//         loadData();
//       }
//     }
//   };

//   const handleAssignTask = (roomId: string, staffId: string, type: string) => {
//     const deadline = new Date();
//     deadline.setDate(deadline.getDate() + 1);
//     const task = managerController.assignHousekeepingTask(
//       roomId,
//       staffId,
//       type,
//       deadline.toISOString()
//     );
//     if (task) {
//       alert('Task assigned successfully!');
//       loadData();
//     }
//   };

//   const handleSendAnnouncement = (message: string, targetRole: string) => {
//     if (message.trim()) {
//       const success = managerController.createAnnouncement(message, targetRole || undefined);
//       if (success) {
//         alert('Announcement sent successfully!');
//       }
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-orange-200">
//         <div className="flex items-center justify-between">
//           <div>
//             <h2 className="text-2xl font-bold text-gray-800">Manager Dashboard</h2>
//             <p className="text-gray-600 mt-1">Analytics, operations management, and strategic oversight</p>
//           </div>
//           <div className="text-right">
//             <div className="text-3xl">📊</div>
//             <p className="text-xs text-gray-500 mt-1">Management Hub</p>
//           </div>
//         </div>
//       </div>

//       {/* Key Metrics */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//         <div className="bg-white/90 rounded-xl p-4 border border-orange-100">
//           <div className="flex items-center">
//             <div className="bg-green-100 p-2 rounded-lg">
//               <DollarSign className="h-5 w-5 text-green-600" />
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-gray-600">Total Revenue</p>
//               <p className="text-lg font-bold text-gray-800">${revenueReport.totalRevenue || 0}</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white/90 rounded-xl p-4 border border-orange-100">
//           <div className="flex items-center">
//             <div className="bg-blue-100 p-2 rounded-lg">
//               <TrendingUp className="h-5 w-5 text-blue-600" />
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-gray-600">Occupancy Rate</p>
//               <p className="text-lg font-bold text-gray-800">{occupancyReport.occupancyRate || 0}%</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white/90 rounded-xl p-4 border border-orange-100">
//           <div className="flex items-center">
//             <div className="bg-orange-100 p-2 rounded-lg">
//               <Users className="h-5 w-5 text-orange-600" />
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-gray-600">Total Staff</p>
//               <p className="text-lg font-bold text-gray-800">{staff.length}</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white/90 rounded-xl p-4 border border-orange-100">
//           <div className="flex items-center">
//             <div className="bg-red-100 p-2 rounded-lg">
//               <AlertTriangle className="h-5 w-5 text-red-600" />
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-gray-600">Low Stock Items</p>
//               <p className="text-lg font-bold text-gray-800">{lowStockItems.length}</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Navigation Tabs */}
//       <div className="flex space-x-1 bg-white/60 p-1 rounded-xl">
//         {[
//           { id: 'analytics', label: 'Analytics', icon: BarChart3 },
//           { id: 'rooms', label: 'Room Pricing', icon: Settings },
//           { id: 'inventory', label: 'Inventory', icon: Package },
//           { id: 'staff', label: 'Staff Management', icon: Users },
//           { id: 'announcements', label: 'Communications', icon: MessageSquare }
//         ].map((tab) => (
//           <button
//             key={tab.id}
//             onClick={() => setActiveTab(tab.id)}
//             className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg font-medium transition-colors duration-200 text-sm ${
//               activeTab === tab.id
//                 ? 'bg-white shadow-md text-orange-600'
//                 : 'text-gray-600 hover:text-orange-600'
//             }`}
//           >
//             <tab.icon className="h-4 w-4" />
//             <span className="hidden sm:inline">{tab.label}</span>
//           </button>
//         ))}
//       </div>

//       {/* Tab Content */}
//       {activeTab === 'analytics' && (
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           {/* Occupancy Report */}
//           <div className="bg-white/90 rounded-xl shadow-md p-6 border border-orange-100">
//             <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
//               <BarChart3 className="h-5 w-5 text-blue-600 mr-2" />
//               Occupancy Analytics
//             </h3>
//             <div className="space-y-4">
//               <div className="flex justify-between">
//                 <span className="text-gray-600">Total Rooms:</span>
//                 <span className="font-semibold">{occupancyReport.totalRooms || 0}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-gray-600">Occupied:</span>
//                 <span className="font-semibold text-blue-600">{occupancyReport.occupiedRooms || 0}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-gray-600">Available:</span>
//                 <span className="font-semibold text-green-600">{occupancyReport.availableRooms || 0}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-gray-600">Occupancy Rate:</span>
//                 <span className="font-bold text-orange-600">{occupancyReport.occupancyRate || 0}%</span>
//               </div>
//             </div>
//           </div>

//           {/* Revenue Report */}
//           <div className="bg-white/90 rounded-xl shadow-md p-6 border border-orange-100">
//             <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
//               <DollarSign className="h-5 w-5 text-green-600 mr-2" />
//               Revenue Analytics
//             </h3>
//             <div className="space-y-4">
//               <div className="flex justify-between">
//                 <span className="text-gray-600">Total Revenue:</span>
//                 <span className="font-bold text-green-600">${revenueReport.totalRevenue || 0}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-gray-600">Paid Invoices:</span>
//                 <span className="font-semibold">{revenueReport.paidInvoices || 0}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-gray-600">Pending Payments:</span>
//                 <span className="font-semibold text-yellow-600">{revenueReport.pendingPayments || 0}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-gray-600">Average Booking:</span>
//                 <span className="font-semibold text-orange-600">${revenueReport.averageBookingValue || 0}</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {activeTab === 'rooms' && (
//         <div className="space-y-4">
//           <h3 className="text-lg font-semibold text-gray-800">Room Pricing Management</h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {rooms.map((room) => (
//               <div key={room.room_id} className="bg-white/90 rounded-xl shadow-md p-6 border border-orange-100">
//                 <div className="flex justify-between items-start mb-4">
//                   <div>
//                     <h4 className="font-semibold text-gray-800">{room.room_id}</h4>
//                     <p className="text-sm text-gray-600">{room.type}</p>
//                     <p className="text-lg font-bold text-orange-600">${room.tariff}/night</p>
//                   </div>
//                   <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                     room.status === 'available' ? 'bg-green-100 text-green-800' :
//                     room.status === 'occupied' ? 'bg-blue-100 text-blue-800' :
//                     'bg-red-100 text-red-800'
//                   }`}>
//                     {room.status}
//                   </span>
//                 </div>
//                 <div className="flex space-x-2">
//                   <input
//                     type="number"
//                     placeholder="New tariff"
//                     className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
//                     onKeyPress={(e) => {
//                       if (e.key === 'Enter') {
//                         handleUpdateTariff(room.room_id, (e.target as HTMLInputElement).value);
//                         (e.target as HTMLInputElement).value = '';
//                       }
//                     }}
//                   />
//                   <button
//                     onClick={(e) => {
//                       const input = e.currentTarget.previousElementSibling as HTMLInputElement;
//                       handleUpdateTariff(room.room_id, input.value);
//                       input.value = '';
//                     }}
//                     className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors duration-200"
//                   >
//                     Update
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {activeTab === 'inventory' && (
//         <div className="space-y-6">
//           {/* Low Stock Alert */}
//           {lowStockItems.length > 0 && (
//             <div className="bg-red-50 border border-red-200 rounded-xl p-4">
//               <div className="flex items-center">
//                 <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
//                 <h4 className="font-semibold text-red-800">Low Stock Alert</h4>
//               </div>
//               <p className="text-red-700 text-sm mt-1">
//                 {lowStockItems.length} item(s) need restocking
//               </p>
//             </div>
//           )}

//           <h3 className="text-lg font-semibold text-gray-800">Inventory Management</h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//             {inventory.map((item) => (
//               <div key={item.item_id} className={`rounded-xl shadow-md p-4 border ${
//                 item.quantity <= item.reorder_level
//                   ? 'bg-red-50 border-red-200'
//                   : 'bg-white/90 border-orange-100'
//               }`}>
//                 <div className="flex justify-between items-start mb-3">
//                   <div>
//                     <h4 className="font-semibold text-gray-800">{item.name}</h4>
//                     <p className="text-sm text-gray-600">Current: {item.quantity}</p>
//                     <p className="text-xs text-gray-500">Reorder at: {item.reorder_level}</p>
//                   </div>
//                   {item.quantity <= item.reorder_level && (
//                     <AlertTriangle className="h-4 w-4 text-red-600" />
//                   )}
//                 </div>
//                 <div className="flex space-x-2">
//                   <input
//                     type="number"
//                     placeholder="Quantity"
//                     className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
//                     onKeyPress={(e) => {
//                       if (e.key === 'Enter') {
//                         handleOrderSupplies(item.item_id, (e.target as HTMLInputElement).value);
//                         (e.target as HTMLInputElement).value = '';
//                       }
//                     }}
//                   />
//                   <button
//                     onClick={(e) => {
//                       const input = e.currentTarget.previousElementSibling as HTMLInputElement;
//                       handleOrderSupplies(item.item_id, input.value);
//                       input.value = '';
//                     }}
//                     className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 transition-colors duration-200"
//                   >
//                     Order
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {activeTab === 'staff' && (
//         <div className="space-y-6">
//           <h3 className="text-lg font-semibold text-gray-800">Staff Management & Task Assignment</h3>

//           {/* Staff Overview */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//             {staff.map((member) => (
//               <div key={member.staff_id} className="bg-white/90 rounded-xl shadow-md p-4 border border-orange-100">
//                 <div className="flex items-center mb-3">
//                   <div className="bg-blue-100 p-2 rounded-lg mr-3">
//                     <Users className="h-4 w-4 text-blue-600" />
//                   </div>
//                   <div>
//                     <h4 className="font-semibold text-gray-800">{member.name}</h4>
//                     <p className="text-sm text-gray-600 capitalize">{member.role}</p>
//                   </div>
//                 </div>
//                 <p className="text-xs text-gray-500">{member.contact}</p>

//                 {member.role === 'housekeeper' && (
//                   <div className="mt-3">
//                     <select
//                       className="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-orange-500"
//                       onChange={(e) => {
//                         const [roomId, taskType] = e.target.value.split('|');
//                         if (roomId && taskType) {
//                           handleAssignTask(roomId, member.staff_id, taskType);
//                           e.target.value = '';
//                         }
//                       }}
//                     >
//                       <option value="">Assign Task</option>
//                       {rooms.filter(r => r.housekeeping_status === 'dirty').map(room => (
//                         <option key={room.room_id} value={`${room.room_id}|cleaning`}>
//                           Clean {room.room_id}
//                         </option>
//                       ))}
//                       {rooms.filter(r => r.status === 'maintenance').map(room => (
//                         <option key={room.room_id} value={`${room.room_id}|maintenance`}>
//                           Maintenance {room.room_id}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>

//           {/* Active Tasks */}
//           <div className="bg-white/90 rounded-xl shadow-md p-6 border border-orange-100">
//             <h4 className="font-semibold text-gray-800 mb-4">Active Housekeeping Tasks</h4>
//             {housekeepingTasks.length === 0 ? (
//               <p className="text-gray-500 text-center py-4">No active tasks</p>
//             ) : (
//               <div className="space-y-3">
//                 {housekeepingTasks.map((task) => (
//                   <div key={task.task_id} className="border border-gray-200 rounded-lg p-3">
//                     <div className="flex justify-between items-start">
//                       <div>
//                         <p className="font-medium text-gray-800">Room: {task.room_id}</p>
//                         <p className="text-sm text-gray-600">Task: {task.type}</p>
//                         <p className="text-sm text-gray-600">
//                           Staff: {staff.find(s => s.staff_id === task.staff_id)?.name}
//                         </p>
//                         <p className="text-xs text-gray-500">
//                           Deadline: {new Date(task.deadline).toLocaleString()}
//                         </p>
//                       </div>
//                       <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                         task.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
//                         task.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
//                         'bg-green-100 text-green-800'
//                       }`}>
//                         {task.status}
//                       </span>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       )}

//       {activeTab === 'announcements' && (
//         <div className="space-y-6">
//           <h3 className="text-lg font-semibold text-gray-800">Staff Communications</h3>

//           <div className="bg-white/90 rounded-xl shadow-md p-6 border border-orange-100">
//             <h4 className="font-semibold text-gray-800 mb-4">Send Announcement</h4>
//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Target Role</label>
//                 <select
//                   id="targetRole"
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
//                 >
//                   <option value="">All Staff</option>
//                   <option value="receptionist">Receptionists</option>
//                   <option value="housekeeper">Housekeepers</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
//                 <textarea
//                   id="message"
//                   rows={4}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
//                   placeholder="Enter your announcement message..."
//                 ></textarea>
//               </div>
//               <button
//                 onClick={() => {
//                   const message = (document.getElementById('message') as HTMLTextAreaElement).value;
//                   const targetRole = (document.getElementById('targetRole') as HTMLSelectElement).value;
//                   handleSendAnnouncement(message, targetRole);
//                   (document.getElementById('message') as HTMLTextAreaElement).value = '';
//                 }}
//                 className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors duration-200"
//               >
//                 Send Announcement
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };
