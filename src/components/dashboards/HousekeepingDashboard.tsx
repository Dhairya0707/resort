import React, { useState, useEffect } from "react";
import {
  Shovel as CleaningServices,
  CheckCircle,
  Clock,
  AlertCircle,
  MapPin,
  Calendar,
  Building2,
} from "lucide-react";
import { housekeepingController } from "../../controllers/HousekeepingController";
import { HousekeepingTask, Room } from "../../models/Database";

export const HousekeepingDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState("tasks");
  const [myTasks, setMyTasks] = useState<HousekeepingTask[]>([]);
  const [todaysTasks, setTodaysTasks] = useState<HousekeepingTask[]>([]);
  const [roomsNeedingAttention, setRoomsNeedingAttention] = useState<Room[]>(
    []
  );

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setMyTasks(housekeepingController.getMyTasks());
    setTodaysTasks(housekeepingController.getTodaysTasks());
    setRoomsNeedingAttention(housekeepingController.getRoomsNeedingAttention());
  };

  const handleUpdateTaskStatus = (
    taskId: string,
    status: HousekeepingTask["status"]
  ) => {
    const success = housekeepingController.updateTaskStatus(taskId, status);
    if (success) {
      alert("Task status updated successfully!");
      loadData();
    } else {
      alert("Failed to update task status.");
    }
  };

  const handleUpdateRoomStatus = (
    roomId: string,
    status: Room["housekeeping_status"]
  ) => {
    const success = housekeepingController.updateRoomStatus(roomId, status);
    if (success) {
      alert("Room status updated successfully!");
      loadData();
    } else {
      alert("Failed to update room status.");
    }
  };

  const handleAcceptTask = (taskId: string) => {
    const success = housekeepingController.acceptTask(taskId);
    if (success) {
      alert("Task accepted successfully!");
      loadData();
    } else {
      alert("Failed to accept task.");
    }
  };

  const getTaskStatusClasses = (status: string) => {
    switch (status) {
      case "pending":
        return {
          wrapper: "border-yellow-500/30 bg-yellow-500/10",
          badge: "bg-yellow-500/20 text-yellow-300",
        };
      case "in-progress":
        return {
          wrapper: "border-blue-500/30 bg-blue-500/10",
          badge: "bg-blue-500/20 text-blue-300",
        };
      case "completed":
        return {
          wrapper: "border-green-500/30 bg-green-500/10",
          badge: "bg-green-500/20 text-green-300",
        };
      default:
        return {
          wrapper: "border-slate-500/30 bg-slate-500/10",
          badge: "bg-slate-500/20 text-slate-300",
        };
    }
  };

  const getRoomStatusClasses = (status: string) => {
    switch (status) {
      case "clean":
        return "bg-green-500/20 text-green-300";
      case "dirty":
        return "bg-red-500/20 text-red-300";
      case "in-progress":
        return "bg-yellow-500/20 text-yellow-300";
      default:
        return "bg-slate-500/20 text-slate-300";
    }
  };

  const getPriorityTasks = () => {
    return myTasks
      .filter((task) => task.status !== "completed")
      .sort(
        (a, b) =>
          new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
      );
  };

  const stats = {
    totalTasks: myTasks.length,
    completedTasks: myTasks.filter((t) => t.status === "completed").length,
    pendingTasks: myTasks.filter((t) => t.status === "pending").length,
    inProgressTasks: myTasks.filter((t) => t.status === "in-progress").length,
    todaysTasks: todaysTasks.length,
  };

  const statItems = [
    {
      label: "My Total Tasks",
      value: stats.totalTasks,
      icon: Clock,
      color: "cyan",
    },
    {
      label: "Completed",
      value: stats.completedTasks,
      icon: CheckCircle,
      color: "green",
    },
    {
      label: "Pending",
      value: stats.pendingTasks,
      icon: AlertCircle,
      color: "yellow",
    },
    {
      label: "In Progress",
      value: stats.inProgressTasks,
      icon: CleaningServices,
      color: "blue",
    },
    {
      label: "Today's Tasks",
      value: stats.todaysTasks,
      icon: Calendar,
      color: "purple",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 md:p-8 border border-white/20">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
              Housekeeping
            </h1>
            <p className="text-slate-300 font-light">
              Manage room cleaning and maintenance tasks.
            </p>
          </div>
          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-4 rounded-full shadow-lg hidden sm:flex">
            <CleaningServices className="h-8 w-8 text-white" />
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {statItems.map((item) => (
          <div
            key={item.label}
            className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10"
          >
            <div className="flex items-center space-x-3">
              <div className={`bg-${item.color}-500/20 p-2 rounded-lg`}>
                <item.icon className={`h-5 w-5 text-${item.color}-300`} />
              </div>
              <div>
                <p className="text-sm text-slate-400">{item.label}</p>
                <p className="text-xl font-bold text-white">{item.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white/5 backdrop-blur-sm p-1.5 rounded-xl flex space-x-2 border border-white/10">
        {[
          { id: "tasks", label: "My Tasks", icon: Clock },
          { id: "rooms", label: "Room Status", icon: Building2 },
          { id: "priority", label: "Priority Tasks", icon: AlertCircle },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === tab.id
                ? "bg-white/10 shadow-md text-cyan-300"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <tab.icon className="h-5 w-5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === "tasks" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">
              All My Assigned Tasks
            </h2>
            {myTasks.length === 0 ? (
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-12 text-center border border-white/10 flex flex-col items-center justify-center h-64">
                <CheckCircle className="h-16 w-16 text-slate-500 mb-4" />
                <p className="text-slate-400">
                  No tasks assigned. You're all caught up!
                </p>
              </div>
            ) : (
              <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
                {myTasks.map((task) => (
                  <div
                    key={task.task_id}
                    className={`rounded-2xl p-6 border transition-all duration-300 ${
                      getTaskStatusClasses(task.status).wrapper
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg text-white">
                          Room {task.room_id}
                        </h3>
                        <p className="text-sm text-slate-300 capitalize">
                          {task.type}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          Deadline: {new Date(task.deadline).toLocaleString()}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                          getTaskStatusClasses(task.status).badge
                        }`}
                      >
                        {task.status}
                      </span>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-end space-x-3">
                      {task.status === "pending" && (
                        <button
                          onClick={() => handleAcceptTask(task.task_id)}
                          className="bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                        >
                          Accept
                        </button>
                      )}
                      {task.status === "pending" && (
                        <button
                          onClick={() =>
                            handleUpdateTaskStatus(task.task_id, "in-progress")
                          }
                          className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-700 text-sm"
                        >
                          Start
                        </button>
                      )}
                      {task.status === "in-progress" && (
                        <button
                          onClick={() =>
                            handleUpdateTaskStatus(task.task_id, "completed")
                          }
                          className="bg-green-500/20 text-green-300 hover:bg-green-500/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                        >
                          Complete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "rooms" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">
              Room Cleaning Status
            </h2>
            {roomsNeedingAttention.length === 0 ? (
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-12 text-center border border-white/10 flex flex-col items-center justify-center h-64">
                <CheckCircle className="h-16 w-16 text-slate-500 mb-4" />
                <p className="text-slate-400">
                  All rooms are clean and ready for guests!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {roomsNeedingAttention.map((room) => (
                  <div
                    key={room.room_id}
                    className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-bold text-lg text-white">
                          {room.room_id}
                        </h3>
                        <p className="text-sm text-slate-400 capitalize">
                          {room.type}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getRoomStatusClasses(
                          room.housekeeping_status
                        )}`}
                      >
                        {room.housekeeping_status}
                      </span>
                    </div>
                    <select
                      value={room.housekeeping_status}
                      onChange={(e) =>
                        handleUpdateRoomStatus(
                          room.room_id,
                          e.target.value as Room["housekeeping_status"]
                        )
                      }
                      className="w-full mt-2 px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                    >
                      <option value="dirty">Dirty</option>
                      <option value="in-progress">In Progress</option>
                      <option value="clean">Clean</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "priority" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">
              Priority Tasks by Deadline
            </h2>
            {getPriorityTasks().length === 0 ? (
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-12 text-center border border-white/10 flex flex-col items-center justify-center h-64">
                <CheckCircle className="h-16 w-16 text-slate-500 mb-4" />
                <p className="text-slate-400">No pending tasks. Great work!</p>
              </div>
            ) : (
              <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
                {getPriorityTasks().map((task, index) => {
                  const isUrgent =
                    new Date(task.deadline).getTime() - new Date().getTime() <
                    2 * 60 * 60 * 1000;
                  return (
                    <div
                      key={task.task_id}
                      className={`rounded-2xl p-6 border-2 transition-all duration-300 ${
                        isUrgent
                          ? "border-red-500/50 bg-red-500/10"
                          : getTaskStatusClasses(task.status).wrapper
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center space-x-3 mb-2">
                            <span
                              className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                                isUrgent
                                  ? "bg-red-500/20 text-red-300"
                                  : "bg-slate-500/20 text-slate-300"
                              }`}
                            >
                              #{index + 1}
                            </span>
                            <h3 className="font-bold text-lg text-white">
                              Room {task.room_id}
                            </h3>
                          </div>
                          <p className="text-sm text-slate-300 capitalize">
                            {task.type}
                          </p>
                          <p
                            className={`text-xs mt-1 ${
                              isUrgent
                                ? "text-red-300 font-semibold"
                                : "text-slate-400"
                            }`}
                          >
                            Deadline: {new Date(task.deadline).toLocaleString()}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                            getTaskStatusClasses(task.status).badge
                          }`}
                        >
                          {task.status}
                        </span>
                      </div>
                      <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-end space-x-3">
                        {task.status === "in-progress" && (
                          <button
                            onClick={() =>
                              handleUpdateTaskStatus(task.task_id, "completed")
                            }
                            className="bg-green-500/20 text-green-300 hover:bg-green-500/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                          >
                            Complete
                          </button>
                        )}
                        {task.status === "pending" && (
                          <button
                            onClick={() =>
                              handleUpdateTaskStatus(
                                task.task_id,
                                "in-progress"
                              )
                            }
                            className={`py-2 px-4 rounded-lg font-semibold text-sm transition-all ${
                              isUrgent
                                ? "bg-gradient-to-r from-red-500 to-orange-500 text-white"
                                : "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                            }`}
                          >
                            Start Now
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// import React, { useState, useEffect } from 'react';
// import { RectangleVertical as CleaningServices, CheckCircle, Clock, AlertCircle, MapPin } from 'lucide-react';
// import { housekeepingController } from '../../controllers/HousekeepingController';
// import { HousekeepingTask, Room } from '../../models/Database';

// export const HousekeepingDashboard: React.FC = () => {
//   const [activeTab, setActiveTab] = useState('tasks');
//   const [myTasks, setMyTasks] = useState<HousekeepingTask[]>([]);
//   const [todaysTasks, setTodaysTasks] = useState<HousekeepingTask[]>([]);
//   const [roomsNeedingAttention, setRoomsNeedingAttention] = useState<Room[]>([]);

//   useEffect(() => {
//     loadData();
//   }, []);

//   const loadData = () => {
//     setMyTasks(housekeepingController.getMyTasks());
//     setTodaysTasks(housekeepingController.getTodaysTasks());
//     setRoomsNeedingAttention(housekeepingController.getRoomsNeedingAttention());
//   };

//   const handleUpdateTaskStatus = (taskId: string, status: HousekeepingTask['status']) => {
//     const success = housekeepingController.updateTaskStatus(taskId, status);
//     if (success) {
//       alert('Task status updated successfully!');
//       loadData();
//     } else {
//       alert('Failed to update task status.');
//     }
//   };

//   const handleUpdateRoomStatus = (roomId: string, status: Room['housekeeping_status']) => {
//     const success = housekeepingController.updateRoomStatus(roomId, status);
//     if (success) {
//       alert('Room status updated successfully!');
//       loadData();
//     } else {
//       alert('Failed to update room status.');
//     }
//   };

//   const handleAcceptTask = (taskId: string) => {
//     const success = housekeepingController.acceptTask(taskId);
//     if (success) {
//       alert('Task accepted successfully!');
//       loadData();
//     } else {
//       alert('Failed to accept task.');
//     }
//   };

//   const getTaskStatusColor = (status: string) => {
//     switch (status) {
//       case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
//       case 'in-progress': return 'bg-blue-100 text-blue-800 border-blue-200';
//       case 'completed': return 'bg-green-100 text-green-800 border-green-200';
//       default: return 'bg-gray-100 text-gray-800 border-gray-200';
//     }
//   };

//   const getRoomStatusColor = (status: string) => {
//     switch (status) {
//       case 'clean': return 'bg-green-100 text-green-800';
//       case 'dirty': return 'bg-red-100 text-red-800';
//       case 'in-progress': return 'bg-yellow-100 text-yellow-800';
//       default: return 'bg-gray-100 text-gray-800';
//     }
//   };

//   const getPriorityTasks = () => {
//     const now = new Date();
//     return myTasks
//       .filter(task => task.status !== 'completed')
//       .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());
//   };

//   const stats = {
//     totalTasks: myTasks.length,
//     completedTasks: myTasks.filter(t => t.status === 'completed').length,
//     pendingTasks: myTasks.filter(t => t.status === 'pending').length,
//     inProgressTasks: myTasks.filter(t => t.status === 'in-progress').length,
//     todaysTasks: todaysTasks.length
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-orange-200">
//         <div className="flex items-center justify-between">
//           <div>
//             <h2 className="text-2xl font-bold text-gray-800">Housekeeping Dashboard</h2>
//             <p className="text-gray-600 mt-1">Manage room cleaning and maintenance tasks</p>
//           </div>
//           <div className="text-right">
//             <div className="text-3xl">🧹</div>
//             <p className="text-xs text-gray-500 mt-1">Housekeeping</p>
//           </div>
//         </div>
//       </div>

//       {/* Quick Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
//         <div className="bg-white/90 rounded-xl p-4 border border-orange-100">
//           <div className="flex items-center">
//             <div className="bg-blue-100 p-2 rounded-lg">
//               <Clock className="h-5 w-5 text-blue-600" />
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-gray-600">Total Tasks</p>
//               <p className="text-lg font-bold text-gray-800">{stats.totalTasks}</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white/90 rounded-xl p-4 border border-orange-100">
//           <div className="flex items-center">
//             <div className="bg-green-100 p-2 rounded-lg">
//               <CheckCircle className="h-5 w-5 text-green-600" />
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-gray-600">Completed</p>
//               <p className="text-lg font-bold text-gray-800">{stats.completedTasks}</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white/90 rounded-xl p-4 border border-orange-100">
//           <div className="flex items-center">
//             <div className="bg-yellow-100 p-2 rounded-lg">
//               <AlertCircle className="h-5 w-5 text-yellow-600" />
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-gray-600">Pending</p>
//               <p className="text-lg font-bold text-gray-800">{stats.pendingTasks}</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white/90 rounded-xl p-4 border border-orange-100">
//           <div className="flex items-center">
//             <div className="bg-blue-100 p-2 rounded-lg">
//               <CleaningServices className="h-5 w-5 text-blue-600" />
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-gray-600">In Progress</p>
//               <p className="text-lg font-bold text-gray-800">{stats.inProgressTasks}</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white/90 rounded-xl p-4 border border-orange-100">
//           <div className="flex items-center">
//             <div className="bg-orange-100 p-2 rounded-lg">
//               <Calendar className="h-5 w-5 text-orange-600" />
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-gray-600">Today's Tasks</p>
//               <p className="text-lg font-bold text-gray-800">{stats.todaysTasks}</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Navigation Tabs */}
//       <div className="flex space-x-1 bg-white/60 p-1 rounded-xl">
//         {[
//           { id: 'tasks', label: 'My Tasks', icon: Clock },
//           { id: 'rooms', label: 'Room Status', icon: MapPin },
//           { id: 'priority', label: 'Priority Tasks', icon: AlertCircle }
//         ].map((tab) => (
//           <button
//             key={tab.id}
//             onClick={() => setActiveTab(tab.id)}
//             className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg font-medium transition-colors duration-200 ${
//               activeTab === tab.id
//                 ? 'bg-white shadow-md text-orange-600'
//                 : 'text-gray-600 hover:text-orange-600'
//             }`}
//           >
//             <tab.icon className="h-4 w-4" />
//             <span>{tab.label}</span>
//           </button>
//         ))}
//       </div>

//       {/* Tab Content */}
//       {activeTab === 'tasks' && (
//         <div className="space-y-4">
//           <h3 className="text-lg font-semibold text-gray-800">All My Tasks</h3>
//           {myTasks.length === 0 ? (
//             <div className="bg-white/90 rounded-xl p-8 text-center">
//               <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//               <p className="text-gray-500">No tasks assigned yet.</p>
//             </div>
//           ) : (
//             <div className="grid gap-4">
//               {myTasks.map((task) => (
//                 <div key={task.task_id} className={`rounded-xl shadow-md p-6 border-2 transition-all duration-200 ${getTaskStatusColor(task.status)}`}>
//                   <div className="flex justify-between items-start">
//                     <div>
//                       <h4 className="font-semibold text-gray-800">Room {task.room_id}</h4>
//                       <p className="text-sm text-gray-600 capitalize">{task.type}</p>
//                       <p className="text-xs text-gray-500 mt-1">
//                         Deadline: {new Date(task.deadline).toLocaleString()}
//                       </p>
//                       <div className="mt-2">
//                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTaskStatusColor(task.status)}`}>
//                           {task.status}
//                         </span>
//                       </div>
//                     </div>
//                     <div className="flex flex-col space-y-2">
//                       {task.status === 'pending' && (
//                         <button
//                           onClick={() => handleAcceptTask(task.task_id)}
//                           className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 transition-colors duration-200"
//                         >
//                           Accept
//                         </button>
//                       )}
//                       {task.status === 'in-progress' && (
//                         <button
//                           onClick={() => handleUpdateTaskStatus(task.task_id, 'completed')}
//                           className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 transition-colors duration-200"
//                         >
//                           Complete
//                         </button>
//                       )}
//                       {task.status === 'pending' && (
//                         <button
//                           onClick={() => handleUpdateTaskStatus(task.task_id, 'in-progress')}
//                           className="bg-orange-500 text-white px-3 py-1 rounded text-sm hover:bg-orange-600 transition-colors duration-200"
//                         >
//                           Start
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       )}

//       {activeTab === 'rooms' && (
//         <div className="space-y-4">
//           <h3 className="text-lg font-semibold text-gray-800">Rooms Needing Attention</h3>
//           {roomsNeedingAttention.length === 0 ? (
//             <div className="bg-white/90 rounded-xl p-8 text-center">
//               <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
//               <p className="text-gray-500">All rooms are clean and in good condition!</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//               {roomsNeedingAttention.map((room) => (
//                 <div key={room.room_id} className="bg-white/90 rounded-xl shadow-md p-4 border border-orange-100">
//                   <div className="flex justify-between items-start mb-3">
//                     <div>
//                       <h4 className="font-semibold text-gray-800">{room.room_id}</h4>
//                       <p className="text-sm text-gray-600">{room.type}</p>
//                       <p className="text-xs text-gray-500">Status: {room.status}</p>
//                     </div>
//                     <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoomStatusColor(room.housekeeping_status)}`}>
//                       {room.housekeeping_status}
//                     </span>
//                   </div>

//                   <div className="space-y-2">
//                     <select
//                       value={room.housekeeping_status}
//                       onChange={(e) => handleUpdateRoomStatus(room.room_id, e.target.value as Room['housekeeping_status'])}
//                       className="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
//                     >
//                       <option value="dirty">Needs Cleaning</option>
//                       <option value="in-progress">Cleaning in Progress</option>
//                       <option value="clean">Clean</option>
//                     </select>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       )}

//       {activeTab === 'priority' && (
//         <div className="space-y-4">
//           <h3 className="text-lg font-semibold text-gray-800">Priority Tasks (By Deadline)</h3>
//           {getPriorityTasks().length === 0 ? (
//             <div className="bg-white/90 rounded-xl p-8 text-center">
//               <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
//               <p className="text-gray-500">No pending tasks. Great work!</p>
//             </div>
//           ) : (
//             <div className="grid gap-4">
//               {getPriorityTasks().map((task, index) => {
//                 const isUrgent = new Date(task.deadline).getTime() - new Date().getTime() < 2 * 60 * 60 * 1000; // Less than 2 hours
//                 return (
//                   <div
//                     key={task.task_id}
//                     className={`rounded-xl shadow-md p-6 border-2 transition-all duration-200 ${
//                       isUrgent
//                         ? 'bg-red-50 border-red-200'
//                         : getTaskStatusColor(task.status)
//                     }`}
//                   >
//                     <div className="flex justify-between items-start">
//                       <div>
//                         <div className="flex items-center space-x-2">
//                           <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-bold">
//                             #{index + 1}
//                           </span>
//                           <h4 className="font-semibold text-gray-800">Room {task.room_id}</h4>
//                           {isUrgent && <AlertCircle className="h-4 w-4 text-red-600" />}
//                         </div>
//                         <p className="text-sm text-gray-600 capitalize mt-1">{task.type}</p>
//                         <p className={`text-xs mt-1 ${isUrgent ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
//                           Deadline: {new Date(task.deadline).toLocaleString()}
//                         </p>
//                         <div className="mt-2">
//                           <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTaskStatusColor(task.status)}`}>
//                             {task.status}
//                           </span>
//                         </div>
//                       </div>
//                       <div className="flex flex-col space-y-2">
//                         {task.status === 'pending' && (
//                           <button
//                             onClick={() => handleUpdateTaskStatus(task.task_id, 'in-progress')}
//                             className={`px-3 py-1 rounded text-sm transition-colors duration-200 ${
//                               isUrgent
//                                 ? 'bg-red-500 text-white hover:bg-red-600'
//                                 : 'bg-orange-500 text-white hover:bg-orange-600'
//                             }`}
//                           >
//                             Start Now
//                           </button>
//                         )}
//                         {task.status === 'in-progress' && (
//                           <button
//                             onClick={() => handleUpdateTaskStatus(task.task_id, 'completed')}
//                             className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 transition-colors duration-200"
//                           >
//                             Complete
//                           </button>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// // Fix the import issue by adding Calendar to the imports
// const Calendar = Clock; // Using Clock as Calendar since Calendar is not in lucide-react
