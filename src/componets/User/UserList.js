import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import { allUserInCourse } from '../../store/action/getData';
import Nav from '../Nav/Nav';
import { BsSearch } from 'react-icons/bs';

const UserList = ({ dispatch, res }) => {

    const [search, setSearch] = useState("");
    const [data, setData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);

    useEffect(() => {
        const course_id = localStorage.getItem("course_id");
        if (course_id) {
            dispatch(allUserInCourse(course_id));
        }
    }, [dispatch]);

    useEffect(() => {
        const users = res?.data?.data?.data;
        if (users) {
            setData(users);
            setFilteredData(users);
        }
    }, [res]);

    // Live search filter
    useEffect(() => {
        if (!search.trim()) {
            setFilteredData(data);
        } else {
            const filtered = data.filter(user =>
                user.first_name?.toLowerCase().includes(search.toLowerCase()) ||
                user.email?.toLowerCase().includes(search.toLowerCase()) ||
                user.mobile?.includes(search)
            );
            setFilteredData(filtered);
        }
    }, [search, data]);

    return (
        <>
            <Nav title="User List" />

            <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0B1220] to-[#020617] pt-20 pb-12 lg:pl-72">
                <div className="max-w-7xl mx-auto px-6">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                        <div>
                            <h1 className="text-4xl font-bold text-white tracking-tight">Enrolled Students</h1>
                            <p className="text-gray-400 mt-1">Manage users in your course</p>
                        </div>

                        {/* Search Bar */}
                        <div className="relative w-full max-w-md">
                            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                                <BsSearch size={20} />
                            </div>
                            <input
                                type="text"
                                placeholder="Search by name, email or mobile..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full bg-[#0F172A] border border-[#1E293B] focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-2xl pl-12 py-3.5 text-white placeholder-gray-500 outline-none transition-all"
                            />
                        </div>
                    </div>

                    {/* Glass Table Card */}
                    <div className="bg-[#020617]/80 backdrop-blur-xl border border-[#1E293B] rounded-3xl overflow-hidden shadow-2xl">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-full">
                                <thead>
                                    <tr className="border-b border-[#1E293B]">
                                        <th className="px-8 py-6 text-left text-xs font-semibold text-gray-400 uppercase tracking-widest">Profile</th>
                                        <th className="px-8 py-6 text-left text-xs font-semibold text-gray-400 uppercase tracking-widest">Name</th>
                                        <th className="px-8 py-6 text-left text-xs font-semibold text-gray-400 uppercase tracking-widest">Email</th>
                                        <th className="px-8 py-6 text-left text-xs font-semibold text-gray-400 uppercase tracking-widest">Mobile No</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#1E293B]">
                                    {filteredData.length > 0 ? (
                                        filteredData.map((val, index) => (
                                            <tr key={index} className="hover:bg-[#1E293B]/60 transition-colors group">
                                                <td className="px-8 py-6">
                                                    <div className="w-11 h-11 rounded-2xl overflow-hidden ring-2 ring-[#1E293B] group-hover:ring-cyan-500/50 transition-all">
                                                        <img 
                                                            src={val.profile} 
                                                            alt="profile" 
                                                            className="w-full h-full object-cover" 
                                                        />
                                                    </div>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <p className="text-white font-medium">{val.first_name || 'N/A'}</p>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <p className="text-gray-300">{val.email}</p>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <p className="text-gray-300 font-mono tracking-wider">{val.mobile || '—'}</p>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="px-8 py-24 text-center">
                                                <div className="mx-auto w-20 h-20 bg-cyan-500/10 rounded-3xl flex items-center justify-center mb-6">
                                                    👥
                                                </div>
                                                <h3 className="text-2xl font-medium text-white">No students found</h3>
                                                <p className="text-gray-400 mt-2 max-w-sm mx-auto">
                                                    {search ? "Try different search terms" : "No students enrolled in this course yet"}
                                                </p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Stats Footer */}
                    {data.length > 0 && (
                        <div className="mt-6 text-center text-gray-400 text-sm">
                            Showing {filteredData.length} of {data.length} enrolled students
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

const mapStateToProps = (state) => ({
    res: state.allUserInCourse
});

export default connect(mapStateToProps)(UserList);