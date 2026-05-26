export const initialState = {
    data: {},
    loading: true,
}

// get course data by teacher uni code

export function getCourseDataByUnicodeReducer(state = initialState, action) {
    switch (action.type) {
        case "COURSE_BYUNIOCODE":
            return { data: action.payload, loading: false };
        default:
            return state;
    }
}

//all user List 

export function getAllUserinCourseReducer(state = initialState, action) {
    switch (action.type) {
        case "USER_ALL_INCOURSE":
            return { data: action.payload, loading: false };
        default:
            return state;
    }
}

//all lecture by course id 

export function getAllLectureByCourseIdREducer(state = initialState, action) {
    switch (action.type) {
        case "LECTURE_BY_COURSEID":
            return { data: action.payload, loading: false };
        default:
            return state;
    }
}

//lecture wise all user 

export function getLectureWiseUserReducer(state = initialState, action) {
    switch (action.type) {
        case "LECTURE_WISE_USER":
            return { data: action.payload, loading: false }
        default:
            return state;
    }
}

//GET COURSE DETAIL

export function getCourseDataReducer(state = initialState, action) {
    switch (action.type) {
        case "COURSE_DETAIL":
            return { data: action.payload, loading: false }
        default:
            return state;
    }
}

//GET COURSE TOTAL USER COUNT

export function getCourseTotalUserReducer(state = initialState, action) {
    switch (action.type) {
        case "COURSE_TOTAL_USER_USER":
            return { data: action.payload, loading: false }
        default:
            return state
    }
}

//GET ALL ASSIGNMENT LIST

export function getAssignmentListReducer(state = initialState, action) {
    switch (action.type) {
        case "ALL_ASSIGNMENT_LIST":
            return { data: action.payload, loading: false }
        default:
            return state
    }
}

//GET ALL VIDEO LIST

export function getAllVideoListReducer(state = initialState, action) {
    switch (action.type) {
        case "ALL_VIDEO_LIST":
            return { data: action.payload, loading: false }
        default:
            return state
    }
}


// VIEW ALL COURSE GROUP

export function fetchCourseGruopReducer(state = initialState, action) {
    switch (action.type) {
        case "VIEW_GROUP":
            return { data: action.payload, loading: false }
        default:
            return state
    }
}


// VIEW ALL COURSE GROUP

export function fetchGruopByIdReducer(state = initialState, action) {
    switch (action.type) {
        case "GROUP_VIEWBY_ID":
            return { data: action.payload, loading: false }
        default:
            return state
    }
}


// VIEW GRUOP CHAT

export function fetchGruopChatByUserReducer(state = initialState, action) {
    switch (action.type) {
        case "GRUOP_CHAT":
            return { data: action.payload, loading: false }
        default:
            return state
    }
}
