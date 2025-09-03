import React, { useState, useEffect } from "react";
import {
  Users,
  Calendar,
  MapPin,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  Hotel,
} from "lucide-react";
import { receptionistController } from "../../controllers/ReceptionistController";
import { Booking, Room } from "../../models/Database";

export const ReceptionistDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [todaysArrivals, setTodaysArrivals] = useState<Booking[]>([]);
  const [todaysDepartures, setTodaysDepartures] = useState<Booking[]>([]);
  const [allRooms, setAllRooms] = useState<Room[]>([]);
  const [allBookings, setAllBookings] = useState<Booking[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setTodaysArrivals(receptionistController.getTodaysArrivals());
    setTodaysDepartures(receptionistController.getTodaysDepartures());
    setAllRooms(receptionistController.getAllRooms());
    setAllBookings(receptionistController.getAllBookings());
  };

  const handleCheckIn = (bookingId: string) => {
    if (receptionistController.checkInGuest(bookingId)) {
      alert("Guest checked in successfully!");
      loadData();
    } else {
      alert("Failed to check in guest.");
    }
  };

  const handleCheckOut = (bookingId: string) => {
    const invoice = receptionistController.checkOutGuest(bookingId);
    if (invoice) {
      alert(
        `Guest checked out successfully! Invoice #${invoice.invoice_id} generated.`
      );
      loadData();
    } else {
      alert("Failed to check out guest.");
    }
  };

  const handleUpdateRoomStatus = (roomId: string, status: Room["status"]) => {
    if (receptionistController.updateRoomStatus(roomId, status)) {
      alert("Room status updated successfully!");
      loadData();
    } else {
      alert("Failed to update room status.");
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case "available":
      case "clean":
        return "bg-green-500/20 text-green-300";
      case "occupied":
      case "checked-in":
        return "bg-blue-500/20 text-blue-300";
      case "maintenance":
        return "bg-yellow-500/20 text-yellow-300";
      case "dirty":
      case "cancelled":
        return "bg-red-500/20 text-red-300";
      case "in-progress":
      case "confirmed":
        return "bg-purple-500/20 text-purple-300";
      case "checked-out":
        return "bg-slate-500/20 text-slate-300";
      default:
        return "bg-slate-500/20 text-slate-300";
    }
  };

  const stats = {
    totalRooms: allRooms.length,
    availableRooms: allRooms.filter((r) => r.status === "available").length,
    occupiedRooms: allRooms.filter((r) => r.status === "occupied").length,
    maintenanceRooms: allRooms.filter((r) => r.status === "maintenance").length,
    occupancyRate:
      allRooms.length > 0
        ? Math.round(
            (allRooms.filter((r) => r.status === "occupied").length /
              allRooms.length) *
              100
          )
        : 0,
  };

  const statItems = [
    {
      label: "Total Rooms",
      value: stats.totalRooms,
      icon: MapPin,
      color: "cyan",
    },
    {
      label: "Available",
      value: stats.availableRooms,
      icon: CheckCircle,
      color: "green",
    },
    {
      label: "Occupied",
      value: stats.occupiedRooms,
      icon: Users,
      color: "blue",
    },
    {
      label: "Maintenance",
      value: stats.maintenanceRooms,
      icon: AlertCircle,
      color: "yellow",
    },
    {
      label: "Occupancy",
      value: `${stats.occupancyRate}%`,
      icon: TrendingUp,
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
              Front Desk
            </h1>
            <p className="text-slate-300 font-light">
              Manage guest arrivals, departures, and room assignments.
            </p>
          </div>
          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-4 rounded-full shadow-lg hidden sm:flex">
            <Hotel className="h-8 w-8 text-white" />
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
          { id: "overview", label: "Daily Overview", icon: Calendar },
          { id: "rooms", label: "Room Management", icon: MapPin },
          { id: "bookings", label: "All Bookings", icon: Users },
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
      <div className="min-h-[400px]">
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Clock className="h-5 w-5 text-green-300 mr-2" />
                Today's Arrivals ({todaysArrivals.length})
              </h3>
              {todaysArrivals.length === 0 ? (
                <p className="text-slate-400 text-center py-8">
                  No arrivals scheduled for today.
                </p>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                  {todaysArrivals.map((b) => (
                    <div
                      key={b.booking_id}
                      className="bg-slate-800/50 p-4 rounded-lg flex justify-between items-center"
                    >
                      <div>
                        <p className="font-medium text-white">
                          Room {b.room_id}
                        </p>
                        <p className="text-sm text-slate-400">
                          Guest ID: {b.guest_id}
                        </p>
                      </div>
                      <button
                        onClick={() => handleCheckIn(b.booking_id)}
                        className="bg-green-500/20 text-green-300 hover:bg-green-500/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        Check In
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Clock className="h-5 w-5 text-yellow-300 mr-2" />
                Today's Departures ({todaysDepartures.length})
              </h3>
              {todaysDepartures.length === 0 ? (
                <p className="text-slate-400 text-center py-8">
                  No departures scheduled for today.
                </p>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                  {todaysDepartures.map((b) => (
                    <div
                      key={b.booking_id}
                      className="bg-slate-800/50 p-4 rounded-lg flex justify-between items-center"
                    >
                      <div>
                        <p className="font-medium text-white">
                          Room {b.room_id}
                        </p>
                        <p className="text-sm text-slate-400">
                          Guest ID: {b.guest_id}
                        </p>
                      </div>
                      <button
                        onClick={() => handleCheckOut(b.booking_id)}
                        className="bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        Check Out
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "rooms" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {allRooms.map((room) => (
              <div
                key={room.room_id}
                className={`rounded-2xl p-4 border transition-all duration-300 ${
                  room.status === "available"
                    ? "bg-green-500/10 border-green-500/30"
                    : "bg-white/5 border-white/10"
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-lg text-white">
                      {room.room_id}
                    </h4>
                    <p className="text-sm text-slate-300 capitalize">
                      {room.type}
                    </p>
                  </div>
                  <div className="text-right space-y-1">
                    <span
                      className={`block px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(
                        room.status
                      )}`}
                    >
                      {room.status}
                    </span>
                    <span
                      className={`block px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(
                        room.housekeeping_status
                      )}`}
                    >
                      {room.housekeeping_status}
                    </span>
                  </div>
                </div>
                <p className="text-xl font-bold text-cyan-400 mb-4">
                  ${room.tariff}
                  <span className="text-sm text-slate-400 font-normal">
                    /night
                  </span>
                </p>
                <select
                  value={room.status}
                  onChange={(e) =>
                    handleUpdateRoomStatus(
                      room.room_id,
                      e.target.value as Room["status"]
                    )
                  }
                  className="w-full mt-2 px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-1 focus:ring-cyan-400/50"
                >
                  <option value="available">Available</option>
                  <option value="occupied">Occupied</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>
            ))}
          </div>
        )}

        {activeTab === "bookings" && (
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-slate-300">
                <thead className="text-xs text-slate-400 uppercase bg-white/5">
                  <tr>
                    <th scope="col" className="px-6 py-3">
                      Booking ID
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Guest
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Room
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Dates
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Status
                    </th>
                    <th scope="col" className="px-6 py-3 text-right">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {allBookings.map((b) => (
                    <tr
                      key={b.booking_id}
                      className="border-b border-white/10 hover:bg-white/5"
                    >
                      <th
                        scope="row"
                        className="px-6 py-4 font-medium text-white whitespace-nowrap"
                      >
                        {b.booking_id}
                      </th>
                      <td className="px-6 py-4">{b.guest_id}</td>
                      <td className="px-6 py-4">{b.room_id}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {b.check_in} to {b.check_out}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(
                            b.status
                          )}`}
                        >
                          {b.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium text-cyan-300 text-right whitespace-nowrap">
                        ${b.total_amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// import React, { useState, useEffect } from 'react';
// import { Users, Calendar, CreditCard, MapPin, CheckCircle, Clock, AlertCircle } from 'lucide-react';
// import { receptionistController } from '../../controllers/ReceptionistController';
// import { Booking, Room } from '../../models/Database';

// export const ReceptionistDashboard: React.FC = () => {
//   const [activeTab, setActiveTab] = useState('overview');
//   const [todaysArrivals, setTodaysArrivals] = useState<Booking[]>([]);
//   const [todaysDepartures, setTodaysDepartures] = useState<Booking[]>([]);
//   const [allRooms, setAllRooms] = useState<Room[]>([]);
//   const [allBookings, setAllBookings] = useState<Booking[]>([]);

//   useEffect(() => {
//     loadData();
//   }, []);

//   const loadData = () => {
//     setTodaysArrivals(receptionistController.getTodaysArrivals());
//     setTodaysDepartures(receptionistController.getTodaysDepartures());
//     setAllRooms(receptionistController.getAllRooms());
//     setAllBookings(receptionistController.getAllBookings());
//   };

//   const handleCheckIn = (bookingId: string) => {
//     const success = receptionistController.checkInGuest(bookingId);
//     if (success) {
//       alert('Guest checked in successfully!');
//       loadData();
//     } else {
//       alert('Failed to check in guest.');
//     }
//   };

//   const handleCheckOut = (bookingId: string) => {
//     const invoice = receptionistController.checkOutGuest(bookingId);
//     if (invoice) {
//       alert(`Guest checked out successfully! Invoice generated: ${invoice.invoice_id}`);
//       loadData();
//     } else {
//       alert('Failed to check out guest.');
//     }
//   };

//   const handleUpdateRoomStatus = (roomId: string, status: Room['status']) => {
//     const success = receptionistController.updateRoomStatus(roomId, status);
//     if (success) {
//       alert('Room status updated successfully!');
//       loadData();
//     } else {
//       alert('Failed to update room status.');
//     }
//   };

//   const getRoomStatusColor = (status: string) => {
//     switch (status) {
//       case 'available': return 'bg-green-100 text-green-800 border-green-200';
//       case 'occupied': return 'bg-blue-100 text-blue-800 border-blue-200';
//       case 'maintenance': return 'bg-red-100 text-red-800 border-red-200';
//       default: return 'bg-gray-100 text-gray-800 border-gray-200';
//     }
//   };

//   const getHousekeepingColor = (status: string) => {
//     switch (status) {
//       case 'clean': return 'bg-green-100 text-green-800';
//       case 'dirty': return 'bg-red-100 text-red-800';
//       case 'in-progress': return 'bg-yellow-100 text-yellow-800';
//       default: return 'bg-gray-100 text-gray-800';
//     }
//   };

//   const stats = {
//     totalRooms: allRooms.length,
//     availableRooms: allRooms.filter(r => r.status === 'available').length,
//     occupiedRooms: allRooms.filter(r => r.status === 'occupied').length,
//     maintenanceRooms: allRooms.filter(r => r.status === 'maintenance').length,
//     occupancyRate: Math.round((allRooms.filter(r => r.status === 'occupied').length / allRooms.length) * 100)
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-orange-200">
//         <div className="flex items-center justify-between">
//           <div>
//             <h2 className="text-2xl font-bold text-gray-800">Reception Dashboard</h2>
//             <p className="text-gray-600 mt-1">Manage guest arrivals, departures, and room assignments</p>
//           </div>
//           <div className="text-right">
//             <div className="text-3xl">🏨</div>
//             <p className="text-xs text-gray-500 mt-1">Front Desk</p>
//           </div>
//         </div>
//       </div>

//       {/* Quick Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
//         <div className="bg-white/90 rounded-xl p-4 border border-orange-100">
//           <div className="flex items-center">
//             <div className="bg-blue-100 p-2 rounded-lg">
//               <MapPin className="h-5 w-5 text-blue-600" />
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-gray-600">Total Rooms</p>
//               <p className="text-lg font-bold text-gray-800">{stats.totalRooms}</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white/90 rounded-xl p-4 border border-orange-100">
//           <div className="flex items-center">
//             <div className="bg-green-100 p-2 rounded-lg">
//               <CheckCircle className="h-5 w-5 text-green-600" />
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-gray-600">Available</p>
//               <p className="text-lg font-bold text-gray-800">{stats.availableRooms}</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white/90 rounded-xl p-4 border border-orange-100">
//           <div className="flex items-center">
//             <div className="bg-blue-100 p-2 rounded-lg">
//               <Users className="h-5 w-5 text-blue-600" />
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-gray-600">Occupied</p>
//               <p className="text-lg font-bold text-gray-800">{stats.occupiedRooms}</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white/90 rounded-xl p-4 border border-orange-100">
//           <div className="flex items-center">
//             <div className="bg-red-100 p-2 rounded-lg">
//               <AlertCircle className="h-5 w-5 text-red-600" />
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-gray-600">Maintenance</p>
//               <p className="text-lg font-bold text-gray-800">{stats.maintenanceRooms}</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white/90 rounded-xl p-4 border border-orange-100">
//           <div className="flex items-center">
//             <div className="bg-orange-100 p-2 rounded-lg">
//               <Calendar className="h-5 w-5 text-orange-600" />
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-gray-600">Occupancy</p>
//               <p className="text-lg font-bold text-gray-800">{stats.occupancyRate}%</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Navigation Tabs */}
//       <div className="flex space-x-1 bg-white/60 p-1 rounded-xl">
//         {[
//           { id: 'overview', label: 'Daily Overview', icon: Calendar },
//           { id: 'rooms', label: 'Room Management', icon: MapPin },
//           { id: 'bookings', label: 'All Bookings', icon: Users }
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
//       {activeTab === 'overview' && (
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           {/* Today's Arrivals */}
//           <div className="bg-white/90 rounded-xl shadow-md p-6 border border-orange-100">
//             <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
//               <Clock className="h-5 w-5 text-green-600 mr-2" />
//               Today's Arrivals ({todaysArrivals.length})
//             </h3>
//             {todaysArrivals.length === 0 ? (
//               <p className="text-gray-500 text-center py-8">No arrivals scheduled for today</p>
//             ) : (
//               <div className="space-y-3">
//                 {todaysArrivals.map((booking) => (
//                   <div key={booking.booking_id} className="border border-gray-200 rounded-lg p-4">
//                     <div className="flex justify-between items-start">
//                       <div>
//                         <p className="font-medium text-gray-800">Guest: {booking.guest_id}</p>
//                         <p className="text-sm text-gray-600">Room: {booking.room_id}</p>
//                         <p className="text-sm text-gray-600">
//                           {booking.check_in} - {booking.check_out}
//                         </p>
//                       </div>
//                       <button
//                         onClick={() => handleCheckIn(booking.booking_id)}
//                         className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition-colors duration-200 text-sm"
//                       >
//                         Check In
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Today's Departures */}
//           <div className="bg-white/90 rounded-xl shadow-md p-6 border border-orange-100">
//             <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
//               <Clock className="h-5 w-5 text-orange-600 mr-2" />
//               Today's Departures ({todaysDepartures.length})
//             </h3>
//             {todaysDepartures.length === 0 ? (
//               <p className="text-gray-500 text-center py-8">No departures scheduled for today</p>
//             ) : (
//               <div className="space-y-3">
//                 {todaysDepartures.map((booking) => (
//                   <div key={booking.booking_id} className="border border-gray-200 rounded-lg p-4">
//                     <div className="flex justify-between items-start">
//                       <div>
//                         <p className="font-medium text-gray-800">Guest: {booking.guest_id}</p>
//                         <p className="text-sm text-gray-600">Room: {booking.room_id}</p>
//                         <p className="text-sm text-gray-600">
//                           Amount: ${booking.total_amount}
//                         </p>
//                       </div>
//                       <button
//                         onClick={() => handleCheckOut(booking.booking_id)}
//                         className="bg-orange-500 text-white px-3 py-1 rounded-lg hover:bg-orange-600 transition-colors duration-200 text-sm"
//                       >
//                         Check Out
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       )}

//       {activeTab === 'rooms' && (
//         <div className="space-y-4">
//           <h3 className="text-lg font-semibold text-gray-800">Room Management</h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//             {allRooms.map((room) => (
//               <div key={room.room_id} className={`rounded-xl shadow-md p-4 border-2 transition-all duration-200 ${getRoomStatusColor(room.status)}`}>
//                 <div className="flex justify-between items-start mb-3">
//                   <div>
//                     <h4 className="font-semibold text-gray-800">{room.room_id}</h4>
//                     <p className="text-sm text-gray-600">{room.type}</p>
//                     <p className="text-lg font-bold text-orange-600">${room.tariff}/night</p>
//                   </div>
//                   <div className="text-right">
//                     <span className={`px-2 py-1 rounded-full text-xs font-medium ${getHousekeepingColor(room.housekeeping_status)}`}>
//                       {room.housekeeping_status}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <select
//                     value={room.status}
//                     onChange={(e) => handleUpdateRoomStatus(room.room_id, e.target.value as Room['status'])}
//                     className="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
//                   >
//                     <option value="available">Available</option>
//                     <option value="occupied">Occupied</option>
//                     <option value="maintenance">Maintenance</option>
//                   </select>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {activeTab === 'bookings' && (
//         <div className="space-y-4">
//           <h3 className="text-lg font-semibold text-gray-800">All Bookings</h3>
//           <div className="bg-white/90 rounded-xl shadow-md border border-orange-100 overflow-hidden">
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead className="bg-orange-50">
//                   <tr>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Booking ID
//                     </th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Guest
//                     </th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Room
//                     </th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Dates
//                     </th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Status
//                     </th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Amount
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {allBookings.map((booking) => (
//                     <tr key={booking.booking_id} className="hover:bg-orange-50">
//                       <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                         {booking.booking_id}
//                       </td>
//                       <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
//                         {booking.guest_id}
//                       </td>
//                       <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
//                         {booking.room_id}
//                       </td>
//                       <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
//                         {booking.check_in} to {booking.check_out}
//                       </td>
//                       <td className="px-4 py-4 whitespace-nowrap">
//                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                           booking.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
//                           booking.status === 'checked-in' ? 'bg-green-100 text-green-800' :
//                           booking.status === 'checked-out' ? 'bg-gray-100 text-gray-800' :
//                           'bg-red-100 text-red-800'
//                         }`}>
//                           {booking.status}
//                         </span>
//                       </td>
//                       <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-orange-600">
//                         ${booking.total_amount}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };
