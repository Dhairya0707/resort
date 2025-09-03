import React, { useState, useEffect } from "react";
import {
  Calendar,
  CreditCard,
  MapPin,
  Palmtree,
  Plus,
  Search,
} from "lucide-react";
import { guestController } from "../../controllers/GuestController";
import { Booking, Room, Invoice } from "../../models/Database";

export const GuestDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState("bookings");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [availableRooms, setAvailableRooms] = useState<Room[]>([]);
  // This state seems unused in the original logic, keeping it in case it's for future use.
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [selectedRoomType, setSelectedRoomType] = useState("");
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setBookings(guestController.getMyBookings());
    setInvoices(guestController.getMyInvoices());
  };

  const handleSearchRooms = () => {
    if (checkIn && checkOut) {
      const rooms = guestController.searchRooms(
        checkIn,
        checkOut,
        selectedRoomType
      );
      setAvailableRooms(rooms);
      setSearched(true);
    } else {
      alert("Please select both check-in and check-out dates.");
    }
  };

  const handleBookRoom = (roomId: string) => {
    const booking = guestController.bookRoom(roomId, checkIn, checkOut);
    if (booking) {
      alert("Room booked successfully!");
      loadData();
      setActiveTab("bookings"); // Switch to bookings tab after successful booking
      setAvailableRooms([]);
      setSearched(false);
    } else {
      alert("Failed to book room. Please try again.");
    }
  };

  const handleCancelBooking = (bookingId: string) => {
    if (confirm("Are you sure you want to cancel this booking?")) {
      const success = guestController.cancelBooking(bookingId);
      if (success) {
        alert("Booking cancelled successfully!");
        loadData();
      } else {
        alert("Cannot cancel this booking.");
      }
    }
  };

  const handlePayInvoice = (invoiceId: string, amount: number) => {
    const success = guestController.makePayment(invoiceId, "card", amount);
    if (success) {
      alert("Payment processed successfully!");
      loadData();
    } else {
      alert("Payment failed. Please try again.");
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      case "checked-in":
        return "bg-green-500/20 text-green-300 border-green-500/30";
      case "checked-out":
        return "bg-slate-600/20 text-slate-400 border-slate-500/30";
      case "cancelled":
        return "bg-red-500/20 text-red-300 border-red-500/30";
      default:
        return "bg-slate-600/20 text-slate-400 border-slate-500/30";
    }
  };

  // This component assumes it's placed within a container with `bg-slate-900`
  return (
    <div className="space-y-8 text-white p-4 md:p-6 lg:p-8">
      {/* Welcome Header */}
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 md:p-8 border border-white/20">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
              Guest Dashboard
            </h1>
            <p className="text-slate-300 font-light">
              Manage your bookings and enjoy your stay.
            </p>
          </div>
          <div className="hidden sm:block">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full shadow-2xl">
              <Palmtree className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white/5 backdrop-blur-sm p-1.5 rounded-xl flex space-x-2 border border-white/10">
        {[
          { id: "bookings", label: "My Bookings", icon: Calendar },
          { id: "search", label: "Book a Room", icon: Plus },
          { id: "payments", label: "My Payments", icon: CreditCard },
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
        {activeTab === "bookings" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Your Stays</h2>
            {bookings.length === 0 ? (
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-12 text-center border border-white/10 flex flex-col items-center justify-center h-64">
                <Calendar className="h-16 w-16 text-slate-500 mb-4" />
                <p className="text-slate-400">You have no bookings yet.</p>
                <p className="text-sm text-slate-500">
                  Click 'Book a Room' to plan your next getaway.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {bookings.map((booking) => (
                  <div
                    key={booking.booking_id}
                    className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg text-white">
                          Room {booking.room_id}
                        </h3>
                        <p className="text-slate-400 text-sm mt-1 flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {booking.check_in} to {booking.check_out}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${getStatusClass(
                          booking.status
                        )}`}
                      >
                        {booking.status.charAt(0).toUpperCase() +
                          booking.status.slice(1)}
                      </span>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                      <p className="text-2xl font-bold text-cyan-400">
                        ${booking.total_amount}
                      </p>
                      {booking.status === "confirmed" && (
                        <button
                          onClick={() =>
                            handleCancelBooking(booking.booking_id)
                          }
                          className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors hover:bg-red-500/10 px-3 py-1 rounded-md"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "search" && (
          <div className="space-y-8">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 md:p-8 border border-white/20">
              <h2 className="text-2xl font-bold text-white mb-6">
                Find Your Perfect Stay
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Check-in
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="block w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="block w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Room Type
                  </label>
                  <select
                    value={selectedRoomType}
                    onChange={(e) => setSelectedRoomType(e.target.value)}
                    className="block w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300"
                  >
                    <option value="">Any</option>
                    <option value="suite">Suite</option>
                    <option value="villa">Villa</option>
                    <option value="bungalow">Bungalow</option>
                    <option value="standard">Standard</option>
                  </select>
                </div>
                <button
                  onClick={handleSearchRooms}
                  className="w-full h-[50px] bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all duration-300 shadow-xl transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <Search className="h-5 w-5" />
                  <span>Search</span>
                </button>
              </div>
            </div>

            {searched && availableRooms.length > 0 && (
              <div className="space-y-6">
                <h3 className="font-semibold text-xl text-white">
                  Available Rooms
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {availableRooms.map((room) => (
                    <div
                      key={room.room_id}
                      className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-bold text-lg text-white capitalize">
                              {room.type}
                            </h4>
                            <p className="text-2xl font-bold text-cyan-400">
                              ${room.tariff}
                              <span className="text-sm text-slate-400 font-normal">
                                /night
                              </span>
                            </p>
                          </div>
                          <div className="bg-slate-700/50 p-2 rounded-lg">
                            <MapPin className="h-5 w-5 text-cyan-300" />
                          </div>
                        </div>
                        <div className="mb-6">
                          <p className="text-sm text-slate-300 mb-2">
                            Amenities:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {room.amenities.map((amenity, index) => (
                              <span
                                key={index}
                                className="bg-slate-700 text-slate-300 px-2.5 py-1 rounded-full text-xs font-medium"
                              >
                                {amenity}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleBookRoom(room.room_id)}
                        className="w-full mt-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all duration-300 shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
                      >
                        Book This Room
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {searched && availableRooms.length === 0 && (
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-12 text-center border border-white/10 flex flex-col items-center justify-center h-64">
                <Calendar className="h-16 w-16 text-slate-500 mb-4" />
                <p className="text-slate-400">
                  No rooms available for the selected dates.
                </p>
                <p className="text-sm text-slate-500">
                  Please try different dates or room types.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === "payments" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Payment History</h2>
            {invoices.length === 0 ? (
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-12 text-center border border-white/10 flex flex-col items-center justify-center h-64">
                <CreditCard className="h-16 w-16 text-slate-500 mb-4" />
                <p className="text-slate-400">You have no payment history.</p>
                <p className="text-sm text-slate-500">
                  Invoices for your bookings will appear here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {invoices.map((invoice) => (
                  <div
                    key={invoice.invoice_id}
                    className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg text-white">
                          Invoice #{invoice.invoice_id}
                        </h3>
                        <p className="text-slate-400 text-sm mt-1">
                          For Booking #{invoice.booking_id}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                          invoice.payment_status === "paid"
                            ? "bg-green-500/20 text-green-300 border-green-500/30"
                            : "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
                        }`}
                      >
                        {invoice.payment_status.charAt(0).toUpperCase() +
                          invoice.payment_status.slice(1)}
                      </span>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                      <p className="text-2xl font-bold text-cyan-400">
                        ${invoice.total_amount}
                      </p>
                      {invoice.payment_status === "pending" && (
                        <button
                          onClick={() =>
                            handlePayInvoice(
                              invoice.invoice_id,
                              invoice.total_amount
                            )
                          }
                          className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-2 px-5 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all duration-300 text-sm shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
                        >
                          Pay Now
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// import React, { useState, useEffect } from 'react';
// import { Calendar, CreditCard, MapPin, Star, Plus, X, Check } from 'lucide-react';
// import { guestController } from '../../controllers/GuestController';
// import { Booking, Room, Invoice } from '../../models/Database';

// export const GuestDashboard: React.FC = () => {
//   const [activeTab, setActiveTab] = useState('bookings');
//   const [bookings, setBookings] = useState<Booking[]>([]);
//   const [invoices, setInvoices] = useState<Invoice[]>([]);
//   const [availableRooms, setAvailableRooms] = useState<Room[]>([]);
//   const [showBookingForm, setShowBookingForm] = useState(false);
//   const [checkIn, setCheckIn] = useState('');
//   const [checkOut, setCheckOut] = useState('');
//   const [selectedRoomType, setSelectedRoomType] = useState('');

//   useEffect(() => {
//     loadData();
//   }, []);

//   const loadData = () => {
//     setBookings(guestController.getMyBookings());
//     setInvoices(guestController.getMyInvoices());
//   };

//   const handleSearchRooms = () => {
//     if (checkIn && checkOut) {
//       const rooms = guestController.searchRooms(checkIn, checkOut, selectedRoomType);
//       setAvailableRooms(rooms);
//     }
//   };

//   const handleBookRoom = (roomId: string) => {
//     const booking = guestController.bookRoom(roomId, checkIn, checkOut);
//     if (booking) {
//       alert('Room booked successfully!');
//       loadData();
//       setShowBookingForm(false);
//       setAvailableRooms([]);
//     } else {
//       alert('Failed to book room. Please try again.');
//     }
//   };

//   const handleCancelBooking = (bookingId: string) => {
//     if (confirm('Are you sure you want to cancel this booking?')) {
//       const success = guestController.cancelBooking(bookingId);
//       if (success) {
//         alert('Booking cancelled successfully!');
//         loadData();
//       } else {
//         alert('Cannot cancel this booking.');
//       }
//     }
//   };

//   const handlePayInvoice = (invoiceId: string, amount: number) => {
//     const success = guestController.makePayment(invoiceId, 'card', amount);
//     if (success) {
//       alert('Payment processed successfully!');
//       loadData();
//     } else {
//       alert('Payment failed. Please try again.');
//     }
//   };

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'confirmed': return 'bg-blue-100 text-blue-800';
//       case 'checked-in': return 'bg-green-100 text-green-800';
//       case 'checked-out': return 'bg-gray-100 text-gray-800';
//       case 'cancelled': return 'bg-red-100 text-red-800';
//       default: return 'bg-gray-100 text-gray-800';
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Welcome Header */}
//       <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-orange-200">
//         <div className="flex items-center justify-between">
//           <div>
//             <h2 className="text-2xl font-bold text-gray-800">Welcome to Paradise Resort</h2>
//             <p className="text-gray-600 mt-1">Manage your bookings and enjoy your stay</p>
//           </div>
//           <div className="text-right">
//             <div className="text-3xl">🏝️</div>
//             <p className="text-xs text-gray-500 mt-1">Tropical Paradise</p>
//           </div>
//         </div>
//       </div>

//       {/* Navigation Tabs */}
//       <div className="flex space-x-1 bg-white/60 p-1 rounded-xl">
//         {[
//           { id: 'bookings', label: 'My Bookings', icon: Calendar },
//           { id: 'search', label: 'Book Room', icon: Plus },
//           { id: 'payments', label: 'Payments', icon: CreditCard }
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
//       {activeTab === 'bookings' && (
//         <div className="space-y-4">
//           <h3 className="text-lg font-semibold text-gray-800">Your Bookings</h3>
//           {bookings.length === 0 ? (
//             <div className="bg-white/90 rounded-xl p-8 text-center">
//               <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//               <p className="text-gray-500">No bookings yet. Book your first room!</p>
//             </div>
//           ) : (
//             <div className="grid gap-4">
//               {bookings.map((booking) => (
//                 <div key={booking.booking_id} className="bg-white/90 rounded-xl shadow-md p-6 border border-orange-100">
//                   <div className="flex justify-between items-start">
//                     <div>
//                       <h4 className="font-semibold text-gray-800">Room {booking.room_id}</h4>
//                       <p className="text-gray-600 text-sm mt-1">
//                         {booking.check_in} to {booking.check_out}
//                       </p>
//                       <p className="text-lg font-bold text-orange-600 mt-2">
//                         ${booking.total_amount}
//                       </p>
//                     </div>
//                     <div className="flex flex-col items-end space-y-2">
//                       <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
//                         {booking.status}
//                       </span>
//                       {booking.status === 'confirmed' && (
//                         <button
//                           onClick={() => handleCancelBooking(booking.booking_id)}
//                           className="text-red-600 hover:text-red-700 text-sm font-medium"
//                         >
//                           Cancel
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

//       {activeTab === 'search' && (
//         <div className="space-y-6">
//           <h3 className="text-lg font-semibold text-gray-800">Book a Room</h3>

//           <div className="bg-white/90 rounded-xl shadow-md p-6 border border-orange-100">
//             <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Check-in</label>
//                 <input
//                   type="date"
//                   value={checkIn}
//                   onChange={(e) => setCheckIn(e.target.value)}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Check-out</label>
//                 <input
//                   type="date"
//                   value={checkOut}
//                   onChange={(e) => setCheckOut(e.target.value)}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Room Type</label>
//                 <select
//                   value={selectedRoomType}
//                   onChange={(e) => setSelectedRoomType(e.target.value)}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
//                 >
//                   <option value="">Any Type</option>
//                   <option value="suite">Suite</option>
//                   <option value="villa">Villa</option>
//                   <option value="bungalow">Bungalow</option>
//                   <option value="standard">Standard</option>
//                 </select>
//               </div>
//               <div className="flex items-end">
//                 <button
//                   onClick={handleSearchRooms}
//                   className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-orange-600 hover:to-pink-600 transition-colors duration-200"
//                 >
//                   Search Rooms
//                 </button>
//               </div>
//             </div>
//           </div>

//           {availableRooms.length > 0 && (
//             <div className="space-y-4">
//               <h4 className="font-semibold text-gray-800">Available Rooms</h4>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {availableRooms.map((room) => (
//                   <div key={room.room_id} className="bg-white/90 rounded-xl shadow-md p-6 border border-orange-100">
//                     <div className="flex justify-between items-start mb-4">
//                       <div>
//                         <h5 className="font-semibold text-gray-800">{room.type}</h5>
//                         <p className="text-2xl font-bold text-orange-600">${room.tariff}/night</p>
//                       </div>
//                       <MapPin className="h-5 w-5 text-gray-400" />
//                     </div>
//                     <div className="mb-4">
//                       <p className="text-sm text-gray-600 mb-2">Amenities:</p>
//                       <div className="flex flex-wrap gap-1">
//                         {room.amenities.map((amenity, index) => (
//                           <span key={index} className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs">
//                             {amenity}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                     <button
//                       onClick={() => handleBookRoom(room.room_id)}
//                       className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:from-green-600 hover:to-blue-600 transition-colors duration-200"
//                     >
//                       Book Now
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       )}

//       {activeTab === 'payments' && (
//         <div className="space-y-4">
//           <h3 className="text-lg font-semibold text-gray-800">Payment History</h3>
//           {invoices.length === 0 ? (
//             <div className="bg-white/90 rounded-xl p-8 text-center">
//               <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//               <p className="text-gray-500">No invoices yet.</p>
//             </div>
//           ) : (
//             <div className="grid gap-4">
//               {invoices.map((invoice) => (
//                 <div key={invoice.invoice_id} className="bg-white/90 rounded-xl shadow-md p-6 border border-orange-100">
//                   <div className="flex justify-between items-start">
//                     <div>
//                       <h4 className="font-semibold text-gray-800">Invoice #{invoice.invoice_id}</h4>
//                       <p className="text-gray-600 text-sm mt-1">
//                         Booking: {invoice.booking_id}
//                       </p>
//                       <p className="text-lg font-bold text-orange-600 mt-2">
//                         ${invoice.total_amount}
//                       </p>
//                     </div>
//                     <div className="flex flex-col items-end space-y-2">
//                       <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                         invoice.payment_status === 'paid'
//                           ? 'bg-green-100 text-green-800'
//                           : 'bg-yellow-100 text-yellow-800'
//                       }`}>
//                         {invoice.payment_status}
//                       </span>
//                       {invoice.payment_status === 'pending' && (
//                         <button
//                           onClick={() => handlePayInvoice(invoice.invoice_id, invoice.total_amount)}
//                           className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors duration-200 text-sm"
//                         >
//                           Pay Now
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
//     </div>
//   );
// };
