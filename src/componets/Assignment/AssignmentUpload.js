import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { AddAssignments } from "../../store/action/addData";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Nav from '../Nav/Nav';
import { BsCloudUploadFill, BsPlusLg } from 'react-icons/bs';

const AssignmentUpload = ({ dispatch, res }) => {

    const [file, setFile] = useState(null);
    const [fileName, setFileName] = useState("");

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            setFile(selectedFile);
            setFileName(selectedFile.name);
        }
    };

    const onSubmit = () => {
        if (!file) {
            toast.error("Please select a file first", { position: toast.POSITION.TOP_CENTER });
            return;
        }

        const course_id = localStorage.getItem("course_id");
        const formData = new FormData();
        formData.append('image', file);

        dispatch(AddAssignments(course_id, formData));
    };

    useEffect(() => {
        const data = res?.data?.data;
        if (data) {
            if (data.code === 201) {
                toast.success(data.message, {
                    position: toast.POSITION.TOP_CENTER
                });

                setTimeout(() => {
                    window.location = "/assignment-list";
                }, 2000);
            }
        }
    }, [res]);

    return (
        <>
            <ToastContainer />

            <Nav title="Add Practice Question" />

            <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0B1220] to-[#020617] pt-20 pb-12">
                <div className="max-w-2xl mx-auto px-6">

                    {/* Glass Card */}
                    <div className="bg-[#020617]/80 backdrop-blur-xl border border-[#1E293B] rounded-3xl p-10 shadow-2xl">

                        {/* Header */}
                        <div className="text-center mb-10">
                            <div className="mx-auto w-20 h-20 bg-cyan-500/10 rounded-3xl flex items-center justify-center mb-6">
                                <BsCloudUploadFill className="text-cyan-400 text-5xl" />
                            </div>
                            <h1 className="text-4xl font-bold text-white tracking-tight">Add New Practice Question</h1>
                            <p className="text-gray-400 mt-3">Upload an image for the assignment</p>
                        </div>

                        {/* Upload Area */}
                        <div className="border-2 border-dashed border-[#1E293B] hover:border-cyan-500/50 rounded-3xl p-12 transition-all group">
                            <label
                                htmlFor="file_input"
                                className="flex flex-col items-center justify-center cursor-pointer"
                            >
                                <BsCloudUploadFill className="text-6xl text-gray-500 group-hover:text-cyan-400 transition-colors" />
                                <p className="text-white text-xl font-medium mt-6">
                                    Click to upload
                                </p>
                                <p className="text-gray-400 text-sm mt-2">or drag and drop your image here</p>
                                <p className="text-cyan-400 text-xs mt-1">(PNG, JPG, JPEG)</p>
                            </label>

                            <input
                                id="file_input"
                                type="file"
                                name="image"
                                onChange={handleFileChange}
                                className="hidden"
                                accept="image/*"
                            />
                        </div>

                        {/* Selected File */}
                        {fileName && (
                            <div className="mt-6 flex items-center gap-3 bg-[#0F172A] border border-[#1E293B] rounded-2xl px-5 py-3">
                                <BsPlusLg className="text-cyan-400" />
                                <p className="text-gray-300 text-sm truncate flex-1">{fileName}</p>
                                <button
                                    onClick={() => { setFile(null); setFileName(""); }}
                                    className="text-red-400 hover:text-red-300 text-xs font-medium"
                                >
                                    Remove
                                </button>
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            onClick={onSubmit}
                            disabled={!file}
                            className={`mt-10 w-full py-4 rounded-2xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3
                                ${file 
                                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/30 text-white' 
                                    : 'bg-gray-700 cursor-not-allowed text-gray-400'}`}
                        >
                            <BsCloudUploadFill className="text-xl" />
                            Upload Assignment
                        </button>

                        <p className="text-center text-gray-500 text-xs mt-6">Maximum file size: 10MB</p>
                    </div>
                </div>
            </div>
        </>
    );
};

const mapStateToProps = (state) => ({
    res: state.AddAssignments,
});

export default connect(mapStateToProps)(AssignmentUpload);