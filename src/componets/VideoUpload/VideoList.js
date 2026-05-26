import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { getVideoList } from '../../store/action/getData';
import { deleteVideo } from '../../store/action/deleteData';
import Nav from '../Nav/Nav';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AiTwotoneDelete } from 'react-icons/ai';
import { BsPlusLg, BsPlayCircleFill } from 'react-icons/bs';

const VideoList = ({ res, dispatch, deleteData }) => {
    const [videolist, setVideoList] = useState([]);

    useEffect(() => {
        dispatch(getVideoList());
    }, [dispatch]);

    useEffect(() => {
        const data = res?.data?.data?.data;
        if (data) setVideoList(data);
    }, [res]);

    const handleDelete = (id) => {
        if (window.confirm("Delete this video permanently?")) {
            dispatch(deleteVideo(id));
        }
    };

    useEffect(() => {
        const response = deleteData?.data?.data;
        if (response) {
            toast.success(response.message, { position: toast.POSITION.TOP_CENTER });
            dispatch(getVideoList());   // refresh list (no full page reload)
        }
    }, [deleteData, dispatch]);

    return (
        <>
            <ToastContainer />

            <Nav title="Video List" />

            {/*
              Keep content clear of the fixed header (pt-20) and sidebar (lg:pl-72)
              that are rendered as part of <Nav>. Pages should include both
              utilities when using the nav layout.
            */}
            <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0B1220] to-[#020617] pt-20 pb-12 lg:pl-72">
                <div className="max-w-7xl mx-auto px-6">

                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
                        <div>
                            <h1 className="text-4xl font-bold text-white tracking-tight">Video Library</h1>
                            <p className="text-gray-400 mt-1">Manage your lecture videos</p>
                        </div>

                        <Link to="/video">
                            <button className="flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 
                            text-white font-semibold px-8 py-3.5 rounded-2xl transition-all duration-300 shadow-lg shadow-cyan-500/30">
                                <BsPlusLg className="text-xl" />
                                Add New Video
                            </button>
                        </Link>
                    </div>

                    {/* Video Grid */}
                    {videolist.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {videolist.map((val, index) => (
                                <div
                                    key={val._id}
                                    className="group bg-[#020617]/80 backdrop-blur-xl border border-[#1E293B] rounded-3xl overflow-hidden hover:border-cyan-500/50 transition-all"
                                >
                                    {/* Video Player */}
                                    <div className="relative bg-black aspect-video">
                                        <video 
                                            controls 
                                            className="w-full h-full object-cover"
                                        >
                                            <source src={val.video?.[0]?.res} type="video/mp4" />
                                            Your browser does not support the video tag.
                                        </video>

                                        {/* Hover Play Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                                            <BsPlayCircleFill className="text-white/80 text-6xl" />
                                        </div>

                                        {/* Delete Button */}
                                        <button
                                            onClick={() => handleDelete(val._id)}
                                            className="absolute top-4 right-4 p-3 bg-black/70 hover:bg-red-600 backdrop-blur-md rounded-2xl text-white opacity-0 group-hover:opacity-100 transition-all"
                                        >
                                            <AiTwotoneDelete className="text-2xl" />
                                        </button>
                                    </div>

                                    {/* Card Content */}
                                    <div className="p-6">
                                        <h3 className="text-white text-xl font-semibold line-clamp-2">
                                            {val.title || `Video ${index + 1}`}
                                        </h3>
                                        {val.desc && (
                                            <p className="text-gray-400 text-sm mt-3 line-clamp-3 leading-relaxed">
                                                {val.desc}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        /* Empty State */
                        <div className="bg-[#020617]/80 backdrop-blur-xl border border-[#1E293B] rounded-3xl p-20 text-center">
                            <div className="mx-auto w-24 h-24 bg-cyan-500/10 rounded-3xl flex items-center justify-center mb-6">
                                <BsPlayCircleFill className="text-6xl text-cyan-400" />
                            </div>
                            <h3 className="text-3xl text-white font-medium">No videos yet</h3>
                            <p className="text-gray-400 mt-3 max-w-md mx-auto">Upload your first lecture video to start building content</p>
                            <Link to="/video">
                                <button className="mt-8 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-10 py-3.5 rounded-2xl">
                                    Upload New Video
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
    res: state.getVideoList,
    deleteData: state.deleteVideo
});

export default connect(mapStateToProps)(VideoList);