import React, { useState, useEffect } from 'react';
import Nav from '../Nav/Nav';
import {
  getAllLectureByCourseID,
  getCourseData,
  getCourseTotalUser
} from '../../store/action/getData';
import { connect } from 'react-redux';
import { BsFillArrowUpRightSquareFill } from 'react-icons/bs';
import { HiUserGroup } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const Dashboard = ({ dispatch, res, course, count }) => {
  const [lectures, setLectures] = useState([]);
  const [courseDetail, setCourseDetail] = useState({});
  const [userCount, setUserCount] = useState(0);

  useEffect(() => {
    const course_id = localStorage.getItem("course_id");
    if (course_id) {
      dispatch(getCourseData(course_id));
      dispatch(getAllLectureByCourseID(course_id));
      dispatch(getCourseTotalUser(course_id));
    }
  }, [dispatch]);

  useEffect(() => { if (res?.data?.data?.data) setLectures(res.data.data.data); }, [res]);
  useEffect(() => { if (course?.data?.data?.data) setCourseDetail(course.data.data.data); }, [course]);
  useEffect(() => { if (count?.data?.data?.data) setUserCount(count.data.data.data); }, [count]);

  return (
    <>
      <Nav title="Dashboard" />

      {/*
        Dashboard content is padded to account for the fixed header (pt-20) and
        the sidebar (lg:pl-72). The <Nav> component renders both the sidebar and
        the top bar, so pages using this layout should include these utility
        classes to avoid being hidden beneath them.
      */}
      <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0B1220] to-[#020617] pt-20 pb-12 lg:pl-72">
        <div className="max-w-7xl mx-auto px-6">

          {/* Page Header */}
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-white tracking-tight">Course Overview</h1>
            <p className="text-gray-400 mt-2">Welcome back to your teaching dashboard</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

            {/* Course Detail Card */}
            <div className="lg:col-span-8">
              <div className="bg-[#020617]/80 backdrop-blur-xl border border-[#1E293B] rounded-3xl p-8">
                {courseDetail.title ? (
                  <>
                    <h2 className="text-3xl font-semibold text-white">{courseDetail.title}</h2>
                    <p className="text-gray-300 mt-4 leading-relaxed">{courseDetail.description}</p>
                  </>
                ) : (
                  <div className="text-center py-16">
                    <p className="text-xl text-gray-400">You are not assigned to any course yet</p>
                    <p className="text-sm text-gray-500 mt-2">Please wait for admin assignment</p>
                  </div>
                )}
              </div>
            </div>

            {/* Enrolled Users Card */}
            <div className="lg:col-span-4">
              <div className="bg-[#020617]/80 backdrop-blur-xl border border-[#1E293B] rounded-3xl p-8 h-full flex flex-col justify-center">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-widest">Total Enrolled</p>
                    <h3 className="text-6xl font-bold text-cyan-400 mt-3">{userCount || 0}</h3>
                  </div>
                  <div className="w-20 h-20 bg-cyan-500/10 rounded-3xl flex items-center justify-center">
                    <HiUserGroup className="text-6xl text-cyan-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Lectures Section */}
            <div className="lg:col-span-12 mt-8">
              <h2 className="text-3xl font-semibold text-white mb-6 flex items-center gap-3">
                Upcoming Lectures
                <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent" />
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {lectures.length > 0 ? (
                  lectures.map((lecture, i) => (
                    <div key={i} className="group bg-[#020617]/80 backdrop-blur-xl border border-[#1E293B] rounded-3xl p-8 hover:border-cyan-500/50 transition-all">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xl text-white font-medium">{lecture.start_time} — {lecture.end_time}</p>
                          <p className="text-gray-400 text-sm mt-1">Lecture Slot</p>
                        </div>
                        <Link to={`/lecture-user/${lecture.code}`}>
                          <BsFillArrowUpRightSquareFill className="text-4xl text-cyan-400 group-hover:text-cyan-300 group-hover:rotate-12 transition-all" />
                        </Link>
                      </div>

                      <div className="mt-8 pt-6 border-t border-[#1E293B]">
                        <p className="text-xs text-gray-400 tracking-widest">TOTAL SEATS</p>
                        <p className="text-4xl font-semibold text-white mt-1">{lecture.slot}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full bg-[#020617]/80 backdrop-blur-xl border border-[#1E293B] rounded-3xl p-20 text-center">
                    <p className="text-2xl text-gray-400">No lectures scheduled yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const mapStateToProps = (state) => ({
  res: state.getAllLectureByCourseID,
  course: state.getCourseData,
  count: state.getCourseTotalUser
});

export default connect(mapStateToProps)(Dashboard);