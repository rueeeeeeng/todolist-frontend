
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Routes, Route, Link , useNavigate} from 'react-router-dom';
import MemberDetail from './MemberDetail'; // 상세 페이지 컴포넌트
import './App.css';

function SignUp() {
    const [members, setMembers] = useState([]);
    const [newMemberName, setNewMemberName] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const navigate = useNavigate();
    const handleCreate = () => {
        // 데이터 준비
        // state에 저장된 newMemberName과 newPassword로 
        // 백엔드(Spring)의 DTO와 똑같은 모양의 JavaScript 객체를 만듦
        const requestBody = {
            memberName: newMemberName,
            password: newPassword  // Member 엔티티가 password를 받으므로 DTO도 받아야 함
        };

        // API 호출
        // axios.post('URL', '보낼 데이터 객체')
        // 'requestBody' 객체가 JSON으로 변환되어 서버로 전송
        axios.post(`http://localhost:8081/members`, requestBody)
            .then(response => {
                // 성공 처리
                // 서버가 반환한 새 멤버(response.data)를 
                // 기존 members state 리스트에 추가
                setMembers([...members, response.data]);

                // 입력창을 비움
                setNewMemberName('');
                setNewPassword('');
                
                navigate('/');
            })
            .catch(error => {
                //API 호출 실패 시 에러 처리
                console.error('멤버 생성 중 에러 발생:', error);
            });
    };


    return (
        <div>
            <input
                type="text"
                placeholder="이름"
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
            />
            <input
                type="password"
                placeholder="비밀번호"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
            />
            <button onClick={handleCreate}>등록</button>
            <Link to="/">
                <button>목록으로 돌아가기</button>
            </Link>
        </div>
    )
}
export default SignUp;