import { Baseurl } from "../../BaseUrl";
import axios from "axios";

//course list by teacher uni code 

const token = localStorage.getItem("token");

export function courseListByUniCode(unique_code) {
    return async (dispatch) => {
        try {
            const response = await axios.get(`${Baseurl}/courses/view-by-code/${unique_code}`);

            var return_response = {
                type: "COURSE_BYUNIOCODE",
                payload: response
            }
            dispatch(return_response);
        } catch (error) {
            console.log("error", error);

            var return_response = {
                type: "COURSE_BYUNIOCODE",
                payload: error
            }
            dispatch(return_response);
        }
    }
}

//all user in course

export function allUserInCourse(id) {
    return async (dispatch) => {
        try {
            const response = await axios.get(`${Baseurl}/enrolled/user-list/${id}`);

            var return_response = {
                type: "USER_ALL_INCOURSE",
                payload: response
            }
            dispatch(return_response);
        } catch (error) {
            console.log("errror", error);
            var return_response = {
                type: "USER_ALL_INCOURSE",
                payload: error
            }
            dispatch(return_response);
        }
    }
}

//all lecture by course id 

export function getAllLectureByCourseID(id) {
    return async (dispatch) => {
        try {

            const response = await axios.get(`${Baseurl}/lecture/view-by-course-id/${id}`)
            console.log("lecture",response)
            var return_response = {
                type: "LECTURE_BY_COURSEID",
                payload: response
            }
           
            dispatch(return_response);
        } catch (error) {
            console.log("error", error);
            var return_response = {
                type: "LECTURE_BY_COURSEID",
                payload: error
            }
        }
    }
}

//lecture wise user 

export function getLectureWiseUser(code) {
    return async (dispatch) => {
        try {
            const response = await axios.get(`${Baseurl}/enrolled/lecture-wise-user-list/${code}`);
            var return_response = {
                type: "LECTURE_WISE_USER",
                payload: response
            }
            dispatch(return_response);
        } catch (error) {
            var return_response = {
                type: "LECTURE_WISE_USER",
                payload: error
            }
            dispatch(return_response)
        }
    }
}

//get course by id 

export function getCourseData(id) {
    return async (dispatch) => {
        try {
            id = localStorage.getItem("course_id")
            const response = await axios.get(`${Baseurl}/courses/view-by-id/${id}`);
            var return_response = {
                type: "COURSE_DETAIL",
                payload: response
            }
            dispatch(return_response);
        } catch (error) {
            console.log("error", error);
            var return_response = {
                type: "COURSE_DETAIL",
                payload: error
            }
        }
    }
}

//get course total user count 
export function getCourseTotalUser(id) {
    return async (dispatch) => {
        try {
            const response = await axios.get(`${Baseurl}/enrolled/course-count/${id}`, {
                headers: {
                    Authorization: token
                }
            });
            var return_response = {
                type: "COURSE_TOTAL_USER_USER",
                payload: response
            }
            dispatch(return_response)
        } catch (error) {
            var return_response = {
                type: "COURSE_TOTAL_USER_USER",
                payload: error
            }
        }
    }
}

//get assignment list 

export function getAssignmentList() {
    return async (dispatch) => {
        console.log("data")
        try {
            const response = await axios.get(`${Baseurl}/assignment/get-by-teacher`, {
                headers: {
                    Authorization: token
                }
            });
            var return_response = {
                type: "ALL_ASSIGNMENT_LIST",
                payload: response
            }
            dispatch(return_response)
        } catch (error) {
            var return_response = {
                type: "ALL_ASSIGNMENT_LIST",
                payload: error
            }
        }
    }
}

//get video list 

export function getVideoList() {
    return async (dispatch) => {
        try {
            const response = await axios.get(`${Baseurl}/video/get-by-teacher`, {
                headers: {
                    Authorization: token
                }
            })
            var return_response = {
                type: "ALL_VIDEO_LIST",
                payload: response
            }
            dispatch(return_response);
        } catch (error) {
            var return_response = {
                type: "ALL_VIDEO_LIST",
                payload: error
            }
        }
    }
}


// VIEW ALL COURSE GROUP

export function fetchCourseGruop(){
    return async (dispatch)=>{
        try {
            const id =  localStorage.getItem('teacher_id');
            const response =  await axios.get(`${Baseurl}/group/view-group/${id}`);
            console.log("response",response)
            const return_response={
                type:"VIEW_GROUP",
                payload:response
            }
            dispatch(return_response);
        } catch (error) {
            const return_response={
                type:"VIEW_GROUP",
                payload:error
            }
            dispatch(return_response);
        }
    }
}


// VIEW GRUOP BY ID

export function fetchGruopById(id){
    return async (dispatch)=>{
        try {
            const response =  await axios.get(`${Baseurl}/group/group-list/${id}`);
            const return_response={
                type:"GROUP_VIEWBY_ID",
                payload:response
            }
            dispatch(return_response);
        } catch (error) {
            const return_response={
                type:"GROUP_VIEWBY_ID",
                payload:error
            }
            dispatch(return_response);
        }
    }
}

// VIEW GRUOP CHAT

export function fetchGruopChatByUser(){
    return async (dispatch)=>{
        try {
            const id = localStorage.getItem("group_id");
            const response =  await axios.get(`${Baseurl}/group/view-chat/${id}`);
            console.log("respo",response)
            const return_response={
                type:"GRUOP_CHAT",
                payload:response
            }
            dispatch(return_response);
        } catch (error) {
            const return_response={
                type:"GRUOP_CHAT",
                payload:error
            }
            dispatch(return_response);
        }
    }
}