import { combineReducers } from "redux";
import {
    teacherLoginReducer,
    AddAssignmentsReducer,
    AddlectureVideoReducer
} from "./reducer/addReducer";
import {
    getCourseDataByUnicodeReducer,
    getAllUserinCourseReducer,
    getAllLectureByCourseIdREducer,
    getLectureWiseUserReducer,
    getCourseDataReducer,
    getCourseTotalUserReducer,
    getAssignmentListReducer,
    getAllVideoListReducer,
    fetchCourseGruopReducer,
    fetchGruopByIdReducer,
    fetchGruopChatByUserReducer
} from "./reducer/getReducer";
import { deleteVideoReducer,
    deleteAssignmentReducer } from './reducer/deleteReducer'

const rootReducer = combineReducers({
    // ADD
    teacherLogin: teacherLoginReducer,
    AddAssignments: AddAssignmentsReducer,
    AddlectureVideo: AddlectureVideoReducer,

    // GET DATA
    courseListByUniCode: getCourseDataByUnicodeReducer,
    allUserInCourse: getAllUserinCourseReducer,
    getAllLectureByCourseID: getAllLectureByCourseIdREducer,
    getLectureWiseUser: getLectureWiseUserReducer,
    getCourseData: getCourseDataReducer,
    getCourseTotalUser: getCourseTotalUserReducer,
    getAssignmentList: getAssignmentListReducer,
    getVideoList: getAllVideoListReducer,
    fetchCourseGruop:fetchCourseGruopReducer,
    fetchGruopById:fetchGruopByIdReducer,
    fetchGruopChatByUser:fetchGruopChatByUserReducer,
    //DELETE DATA 
    deleteVideo: deleteVideoReducer,
    deleteAssignment:deleteAssignmentReducer
})

export default rootReducer;