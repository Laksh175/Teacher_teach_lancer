import React, { useEffect, useRef, useState } from 'react';
import { connect } from 'react-redux';
import Nav from '../Nav/Nav';
import {
  fetchCourseGruop,
  fetchGruopById,
  fetchGruopChatByUser
} from "../../store/action/getData";
import { io } from 'socket.io-client';
import { Baseurl } from '../../BaseUrl';
import { BsSendFill, BsPeopleFill, BsChatLeftText } from 'react-icons/bs';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const socket = io.connect(Baseurl);

const Index = ({ dispatch, res, groupid, gruop_chat }) => {

  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [teacherProfile] = useState(localStorage.getItem("teacher_profile"));
  const teacher_id = localStorage.getItem("teacher_id");

  const messagesEndRef = useRef(null);

  /* ================= Fetch Groups ================= */
  useEffect(() => {
    dispatch(fetchCourseGruop());
  }, [dispatch]);

  useEffect(() => {
    const data = res?.data?.data?.data;
    if (data) setGroups(data);
  }, [res]);

  /* ================= Select Group & Load Chat ================= */
  const selectGroup = (group) => {
    setSelectedGroup(group);
    localStorage.setItem("group_id", group._id);
    dispatch(fetchGruopById(group._id));
    dispatch(fetchGruopChatByUser());
  };

  /* ================= Load Group Details ================= */
  useEffect(() => {
    const data = groupid?.data?.data?.data;
    if (data) setSelectedGroup(data);
  }, [groupid]);

  /* ================= Load Messages ================= */
  useEffect(() => {
    const data = gruop_chat?.data?.data;
    if (data?.code === 200) {
      setMessages(data.data?.chat || []);
    } else if (data?.code === 404) {
      setMessages([]);
    }
  }, [gruop_chat]);

  /* ================= Auto Scroll ================= */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ================= Send Message ================= */
  const sendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedGroup) return;

    const trimmedMessage = newMessage.trim();

    // Optimistically update UI so sent messages appear immediately
    setMessages((prev) => [
      ...prev,
      {
        sender_id: teacher_id,
        sender: teacher_id,
        senderName: "You",
        message: trimmedMessage,
        createdAt: new Date().toISOString(),
      },
    ]);

    socket.emit("groupChat", {
      group_id: selectedGroup._id,
      sender_id: teacher_id,
      message: trimmedMessage,
    });

    setNewMessage("");
    // dispatch(fetchGruopChatByUser()); // refresh
  };

  /* ================= Real-time Listener ================= */
  useEffect(() => {
    socket.on("groupChatMessage", (data) => {
      if (selectedGroup && data.group_id === selectedGroup._id) {
        dispatch(fetchGruopChatByUser());
      }
    });

    return () => socket.off("groupChatMessage");
  }, [selectedGroup, dispatch]);

  return (
    <>
      <ToastContainer />

      <Nav title="Group Chat" />

      <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0B1220] to-[#020617] pt-20 pb-6 lg:pl-72">
        <div className="max-w-7xl mx-auto h-[calc(100vh-80px)] flex gap-6 px-6">

          {/* ==================== SIDEBAR - Groups List ==================== */}
          <div className="w-96 bg-[#020617]/90 backdrop-blur-xl border border-[#1E293B] rounded-3xl overflow-hidden flex flex-col">

            {/* Teacher Header */}
            <div className="p-6 border-b border-[#1E293B] flex items-center gap-4 bg-[#0F172A]">
              <div className="w-14 h-14 rounded-2xl overflow-hidden ring-2 ring-cyan-500/30">
                <img src={teacherProfile} alt="Teacher" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-white font-semibold text-lg">You (Teacher)</p>
                <p className="text-cyan-400 text-sm flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Online
                </p>
              </div>
            </div>

            {/* Groups */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scroll">
              <div className="px-4 py-3 flex items-center gap-2 text-cyan-400">
                <BsPeopleFill className="text-xl" />
                <h3 className="uppercase text-xs font-semibold tracking-widest">Course Groups</h3>
              </div>

              {groups.length > 0 ? (
                groups.map((group) => (
                  <div
                    key={group._id}
                    onClick={() => selectGroup(group)}
                    className={`flex items-center gap-4 p-4 rounded-3xl cursor-pointer transition-all hover:bg-[#1E293B]
                      ${selectedGroup?._id === group._id ? 'bg-[#1E293B] border border-cyan-500/50' : ''}`}
                  >
                    <div className="w-12 h-12 rounded-2xl overflow-hidden border border-[#1E293B] flex-shrink-0">
                      {group.group_img ? (
                        <img src={group.group_img} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                          <BsPeopleFill className="text-3xl text-white" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-semibold truncate">{group.group_name}</h4>
                      <p className="text-gray-400 text-sm line-clamp-2 mt-0.5">{group.group_desc}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-20 text-gray-400">No groups available</div>
              )}
            </div>
          </div>

          {/* ==================== MAIN CHAT AREA ==================== */}
          <div className="flex-1 bg-[#020617]/90 backdrop-blur-xl border border-[#1E293B] rounded-3xl flex flex-col overflow-hidden">

            {selectedGroup ? (
              <>
                {/* Chat Header */}
                <div className="px-8 py-5 border-b border-[#1E293B] flex items-center gap-4 bg-[#0F172A]">
                  <div className="w-12 h-12 rounded-2xl overflow-hidden border border-[#1E293B]">
                    {selectedGroup.group_img ? (
                      <img src={selectedGroup.group_img} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-3xl font-bold">
                        {selectedGroup.group_name?.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div>
                    <h2 className="text-white text-2xl font-semibold">{selectedGroup.group_name}</h2>
                    <p className="text-gray-400 text-sm">{selectedGroup.group_desc}</p>
                  </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 p-8 overflow-y-auto space-y-6 custom-scroll bg-[#020617]/50">
                  {messages.length > 0 ? (
                    messages.map((msg, index) => {
                      const isMe = msg.sender === teacher_id || msg.sender_id === teacher_id;
                      return (
                        <div key={index} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[70%] px-6 py-3.5 rounded-3xl ${isMe 
                            ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-br-none' 
                            : 'bg-[#1E293B] text-gray-200 rounded-bl-none'}`}>
                            {!isMe && msg.senderName && (
                              <p className="text-cyan-400 text-xs mb-1 font-medium">{msg.senderName}</p>
                            )}
                            <p className="leading-relaxed">{msg.message}</p>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center">
                      <BsChatLeftText className="text-7xl text-cyan-500/30 mb-6" />
                      <p className="text-2xl text-gray-400">No messages yet</p>
                      <p className="text-gray-500 mt-2">Be the first to say something!</p>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <div className="p-6 border-t border-[#1E293B] bg-[#020617]">
                  <form onSubmit={sendMessage} className="flex gap-3">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type your message here..."
                      className="flex-1 bg-[#0F172A] border border-[#1E293B] focus:border-cyan-500 rounded-3xl px-7 py-4 text-white placeholder-gray-400 outline-none transition-all"
                    />
                    <button
                      type="submit"
                      disabled={!newMessage.trim()}
                      className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 px-9 rounded-3xl flex items-center justify-center transition-all"
                    >
                      <BsSendFill className="text-xl" />
                    </button>
                  </form>
                </div>
              </>
            ) : (
              /* Empty Chat State */
              <div className="flex-1 flex items-center justify-center text-center p-12">
                <div>
                  <div className="mx-auto w-28 h-28 bg-cyan-500/10 rounded-3xl flex items-center justify-center mb-8">
                    <BsPeopleFill className="text-7xl text-cyan-400" />
                  </div>
                  <h1 className="text-4xl font-bold text-white mb-4">Group Chat</h1>
                  <p className="text-gray-400 max-w-md mx-auto text-lg">
                    Select any group from the sidebar to start chatting with your students
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

const mapStateToProps = (state) => ({
  res: state.fetchCourseGruop,
  groupid: state.fetchGruopById,
  gruop_chat: state.fetchGruopChatByUser
});

export default connect(mapStateToProps)(Index);