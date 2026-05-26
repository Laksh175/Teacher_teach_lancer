import { Baseurl } from "../../BaseUrl";
import axios from 'axios'



const token = localStorage.getItem("token");

//DELETE VIDEO 

export function deleteVideo(id) {
    return async (dispatch) => {
        try {
            const response = await axios.delete(`${Baseurl}/video/delete/${id}`,{
                headers:{
                    Authorization:token
                }
            })
            var return_response = {
                type: "VIDEO_DELETE",
                payload: response
            }
            dispatch(return_response);
        } catch (error) {
            console.log("error", error);
            var return_response = {
                type: "VIDEO_DELETE",
                payload: error
            }
        }
    }
}

// DELETE ASSIGNMENT

export function deleteAssignment(id) {
    return async (dispatch) => {
        try {
            const response = await axios.delete(`${Baseurl}/assignment/delete/${id}`,{
                headers:{
                    Authorization:token
                }
            })
            console.log("response", response);
            var return_response = {
                type: "ASSIGNMENT_DELETE",
                payload: response
            }
            dispatch(return_response);
        } catch (error) {
            console.log("error", error);
            var return_response = {
                type: "ASSIGNMENT_DELETE",
                payload: error
            }
        }
    }
}