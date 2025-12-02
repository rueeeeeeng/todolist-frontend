import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Routes, Route, Link } from 'react-router-dom';
import MemberDetail from './MemberDetail';
import './App.css';
import MemberList from './MemberList';
import SignUp from './SignUp';
function App() {
  return (
    <Routes>

      {/* path="/" (메인 경로)일 때는 <MemberList>를 보여줍니다. */}
      <Route path="/" element={<MemberList />} />

      {/* path="/signup" (회원가입 경로)일 때는 <SignUp>을 보여줍니다. */}
      <Route path="/signup" element={<SignUp />} />

      {/* path="/members/:id" (상세 경로)일 때는 <MemberDetail>을 보여줍니다. */}
      <Route path="/members/:id" element={<MemberDetail />} />
    </Routes>
  );
}

export default App;