export const initialState = {
    data: {},
    loading: true,
}

//DELETE VIDEO  

export function deleteVideoReducer(state = initialState, action) {
    switch (action.type) {
        case "VIDEO_DELETE":
            return { data: action.payload, loading: false };
        default:
            return state
    }
}

// DELETE ASSIGNMENT

export function deleteAssignmentReducer(state = initialState, action) {
    switch (action.type) {
        case "ASSIGNMENT_DELETE":
            return { data: action.payload, loading: false };
        default:
            return state
    }
}