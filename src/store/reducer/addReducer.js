export const initialState = {
    data: {},
    loading: true,
}

//teache login reducer

export function teacherLoginReducer(state = initialState, action) {
    switch (action.type) {
        case "TEACHER_LOGIN":
            return { data: action.payload, loading: false };
        default:
            return state;
    }
}


// ADD ASSIGNMENTS

export function AddAssignmentsReducer(state=initialState,action){
    switch(action.type){
        case "ADD_ASSIGNMENTS":
            return{data: action.payload,loading:false}
        default:
            return state;
    }
}

// ADD VIDEO 

export function AddlectureVideoReducer(state= initialState,action){
    switch(action.type){
        case "ADD_LECTURE":
            return {data:action.payload,loading:false}
        default:
            return state;
    }
}
