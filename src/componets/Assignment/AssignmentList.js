import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import Nav from '../Nav/Nav';
import { Link } from 'react-router-dom';
import { getAssignmentList } from '../../store/action/getData';
import { deleteAssignment } from '../../store/action/deleteData';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AiTwotoneDelete } from 'react-icons/ai';
import { BsPlusLg } from 'react-icons/bs';

const AssignmentList = ({ res, dispatch, deleteData }) => {
    const [data, setData] = useState([]);

    useEffect(() => {
        dispatch(getAssignmentList());
    }, [dispatch]);

    useEffect(() => {
        const assignments = res?.data?.data?.data;
        if (assignments) setData(assignments);
    }, [res]);

    const handleDelete = (id) => {
        dispatch(deleteAssignment(id));
    };

    useEffect(() => {
        const response = deleteData?.data?.data;
        if (response) {
            toast.success(response.message, { position: toast.POSITION.TOP_CENTER });
            dispatch(getAssignmentList()); // refresh list
        }
    }, [deleteData, dispatch]);

    return (
        <>
            <ToastContainer />

            <Nav title="Practical Question" />

            {/*
              Account for the fixed header (pt-20) and sidebar (lg:pl-72) that live
              inside <Nav>. This ensures the page content is not obscured on load.
            */}
            <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0B1220] to-[#020617] pt-20 pb-12 lg:pl-72">
                <div className="max-w-7xl mx-auto px-6">

                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
                        <div>
                            <h1 className="text-4xl font-bold text-white tracking-tight">Practice List</h1>
                            <p className="text-gray-400 mt-1">Manage your assignment questions</p>
                        </div>

                        <Link to="/assignment">
                            <button className="flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 
                            text-white font-semibold px-8 py-3.5 rounded-2xl transition-all duration-300 shadow-lg shadow-cyan-500/30">
                                <BsPlusLg className="text-xl" />
                                Add New Assignment
                            </button>
                        </Link>
                    </div>

                    {/* Assignments Grid */}
                    {data.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {data.map((val, index) => (
                                <div
                                    key={val._id}
                                    className="group bg-[#020617]/80 backdrop-blur-xl border border-[#1E293B] rounded-3xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300"
                                >
                                    {/* Image Container */}
                                    <div className="relative h-56 bg-[#0F172A] flex items-center justify-center overflow-hidden">
                                        <img
                                            src={val.image?.[0]?.res}
                                            alt={`Practice Task ${index + 1}`}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        
                                        {/* Delete Button */}
                                        <button
                                            onClick={() => handleDelete(val._id)}
                                            className="absolute top-4 right-4 p-3 bg-black/60 hover:bg-red-500/90 backdrop-blur-md rounded-2xl text-white opacity-0 group-hover:opacity-100 transition-all duration-300"
                                        >
                                            <AiTwotoneDelete className="text-2xl" />
                                        </button>
                                    </div>

                                    {/* Card Content */}
                                    <div className="p-6">
                                        <div className="flex items-center justify-between">
                                            <p className="text-cyan-400 text-sm font-medium tracking-widest">
                                                PRACTICE TASK {index + 1}
                                            </p>
                                        </div>
                                        <h3 className="text-white text-xl font-semibold mt-2 line-clamp-2">
                                            {val.title || `Assignment ${index + 1}`}
                                        </h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        /* Empty State */
                        <div className="bg-[#020617]/80 backdrop-blur-xl border border-[#1E293B] rounded-3xl p-20 text-center">
                            <div className="mx-auto w-20 h-20 bg-cyan-500/10 rounded-3xl flex items-center justify-center mb-6">
                                <BsPlusLg className="text-5xl text-cyan-400" />
                            </div>
                            <h3 className="text-2xl text-white font-medium">No assignments yet</h3>
                            <p className="text-gray-400 mt-3">Create your first practice task</p>
                            <Link to="/assignment">
                                <button className="mt-8 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-10 py-3 rounded-2xl">
                                    Add New Assignment
                                </button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

const mapStateToProps = (state) => ({
    res: state.getAssignmentList,
    deleteData: state.deleteAssignment,
});

export default connect(mapStateToProps)(AssignmentList);