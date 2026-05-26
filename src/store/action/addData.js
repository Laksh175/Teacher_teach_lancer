import { Baseurl } from "../../BaseUrl";
import axios from 'axios'



const token = localStorage.getItem("token")

export function teacherLogin(data) {
    return async (dispatch) => {
        try {

            const response = await axios.post(`${Baseurl}/teacher/login`, data);
            localStorage.setItem('token', response.data.token)
            localStorage.setItem('teacher_profile',response.data.teacher_profile)
            localStorage.setItem('teacher_id', response.data.teacher_id)
            localStorage.setItem('uni_code', response.data.unique_code)
            localStorage.setItem('course_id', response.data.course_id)
            var return_response = {
                type: "TEACHER_LOGIN",
                payload: response
            }
            dispatch(return_response);
        }
        catch (error) {
            var return_response = {
                type: "TEACHER_LOGIN",
                payload: error
            }
            dispatch(return_response)
        }
    }
}

// ADD ASSIGNMENTS
export function AddAssignments(id, data) {
console.log("hello")
    return async (dispatch) => {
        try {
            const response = await axios.post(`${Baseurl}/assignment/insert/${id}`, data, {
                headers: {
                    Authorization: token
                }
            });
            console.log("response", response);

            var return_response = {
                type: "ADD_ASSIGNMENTS",
                payload: response
            }
            dispatch(return_response);
        } catch (error) {
            console.log("error", error);

            var return_response = {
                type: "ADD_ASSIGNMENTS",
                payload: error
            }
            dispatch(return_response);
        }
    }
}

// ADD LECTURE VIDEO

export function AddlectureVideo(id, data) {
    return async (dispatch) => {
        try {
            const response = await axios.post(`${Baseurl}/video/insert/${id}`, data, {
                headers: {
                    Authorization: token
                }
            });
            console.log("responseee:::", response);
            var return_response = {
                type: "ADD_LECTURE",
                payload: response
            }
            dispatch(return_response);
        } catch (error) {
            console.log("errorrrr", error);
            var return_response = {
                type: 'ADD_LECTURE',
                payload: error
            }
            dispatch(return_response);
        }
    }
}
