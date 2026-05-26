import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import Nav from '../Nav/Nav';
import { AddlectureVideo } from '../../store/action/addData';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BsCloudUploadFill, BsFilm, BsPlusLg } from 'react-icons/bs';

const VideoUpload = ({ dispatch, res }) => {

    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');
    const [videoFile, setVideoFile] = useState(null);
    const [fileName, setFileName] = useState('');

    const videoHandler = (e) => {
        if (e.target.files && e.target.files[0]) {
            const selected = e.target.files[0];
            setVideoFile(selected);
            setFileName(selected.name);
        }
    };

    const handleUpload = () => {
        if (!title.trim() || !desc.trim() || !videoFile) {
            toast.error("Please fill all fields and select a video", {
                position: toast.POSITION.TOP_CENTER
            });
            return;
        }

        const course_id = localStorage.getItem('course_id');
        const formData = new FormData();
        formData.append('title', title);
        formData.append('desc', desc);
        formData.append('video', videoFile);

        dispatch(AddlectureVideo(course_id, formData));
    };

    useEffect(() => {
        const data = res?.data?.data;
        if (data) {
            if (data.code === 201 || data.message) {
                toast.success(data.message || "Video uploaded successfully!", {
                    position: toast.POSITION.TOP_CENTER
                });
                setTimeout(() => {
                    window.location = "/video-list";
                }, 1800);
            }
        }
    }, [res]);

    return (
        <>
            <ToastContainer />

            <Nav title="Upload New Video" />

            <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0B1220] to-[#020617] pt-20 pb-12 lg:pl-72">
                <div className="max-w-2xl mx-auto px-6">

                    {/* Glass Card */}
                    <div className="bg-[#020617]/80 backdrop-blur-xl border border-[#1E293B] rounded-3xl p-10 shadow-2xl">

                        {/* Header */}
                        <div className="text-center mb-10">
                            <div className="mx-auto w-20 h-20 bg-cyan-500/10 rounded-3xl flex items-center justify-center mb-6">
                                <BsFilm className="text-cyan-400 text-5xl" />
                            </div>
                            <h1 className="text-4xl font-bold text-white tracking-tight">Upload Lecture Video</h1>
                            <p className="text-gray-400 mt-3">Add a new video to your course library</p>
                        </div>

                        <div className="space-y-8">

                            {/* Title */}
                            <div>
                                <label className="block text-gray-300 text-sm font-medium mb-2">Video Title</label>
                                <input
                                    type="text"
                                    placeholder="Enter video title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full bg-[#0F172A] border border-[#1E293B] focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-2xl px-6 py-3.5 text-white placeholder-gray-500 outline-none transition-all"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-gray-300 text-sm font-medium mb-2">Description</label>
                                <textarea
                                    placeholder="Enter video description..."
                                    value={desc}
                                    onChange={(e) => setDesc(e.target.value)}
                                    rows={4}
                                    className="w-full bg-[#0F172A] border border-[#1E293B] focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-2xl px-6 py-3.5 text-white placeholder-gray-500 outline-none resize-y transition-all"
                                />
                            </div>

                            {/* Video Upload Area */}
                            <div>
                                <label className="block text-gray-300 text-sm font-medium mb-2">Upload Video</label>
                                <label
                                    htmlFor="video_input"
                                    className="block border-2 border-dashed border-[#1E293B] hover:border-cyan-500/50 rounded-3xl p-12 cursor-pointer transition-all group text-center"
                                >
                                    <BsCloudUploadFill className="mx-auto text-6xl text-gray-500 group-hover:text-cyan-400 transition-colors" />
                                    <p className="text-white text-xl font-medium mt-6">Click or drag video here</p>
                                    <p className="text-gray-400 text-sm mt-1">MP4, MOV, AVI (max 500MB recommended)</p>
                                </label>
                                <input
                                    id="video_input"
                                    type="file"
                                    accept="video/*"
                                    onChange={videoHandler}
                                    className="hidden"
                                />
                            </div>

                            {/* Selected File */}
                            {fileName && (
                                <div className="flex items-center justify-between bg-[#0F172A] border border-[#1E293B] rounded-2xl px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <BsFilm className="text-cyan-400 text-xl" />
                                        <p className="text-gray-300 truncate max-w-xs">{fileName}</p>
                                    </div>
                                    <button
                                        onClick={() => { setVideoFile(null); setFileName(''); }}
                                        className="text-red-400 hover:text-red-300 text-sm font-medium"
                                    >
                                        Remove
                                    </button>
                                </div>
                            )}

                            {/* Upload Button */}
                            <button
                                onClick={handleUpload}
                                disabled={!title.trim() || !desc.trim() || !videoFile}
                                className={`w-full py-4 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 transition-all duration-300
                                    ${title.trim() && desc.trim() && videoFile
                                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/30 text-white'
                                        : 'bg-gray-700 cursor-not-allowed text-gray-400'}`}
                            >
                                <BsCloudUploadFill className="text-xl" />
                                Upload Video Now
                            </button>
                        </div>

                        <p className="text-center text-gray-500 text-xs mt-8">Your video will be processed after upload</p>
                    </div>
                </div>
            </div>
        </>
    );
};

const mapStateToProps = (state) => ({
    res: state.AddlectureVideo
});

export default connect(mapStateToProps)(VideoUpload);