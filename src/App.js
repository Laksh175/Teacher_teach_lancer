import './App.css';
import Login from './componets/Login/Login';
import { Route, Routes } from 'react-router-dom';
import VideoUpload from './componets/VideoUpload/VideoUpload';
import AssignmentUpload from './componets/Assignment/AssignmentUpload';
import UserList from './componets/User/UserList';
import Dashboard from './componets/Dashboard/Dashboard';
import LectureList from './componets/LectureUser/LectureList';
import AssignmentList from './componets/Assignment/AssignmentList';
import VideoList from './componets/VideoUpload/VideoList';
import Chat from "./componets/Chat/Index";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/video-list' element={<VideoList />} />
        <Route path='/video' element={<VideoUpload />} />
        <Route path='/assignment-list' element={<AssignmentList />} />
        <Route path='/assignment' element={<AssignmentUpload />} />
        <Route path='/user' element={<UserList />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/lecture-user/:code' element={<LectureList />} />
        <Route path='/chat' element={<Chat />} />
      </Routes>
    </div>
  );
}

export default App;
