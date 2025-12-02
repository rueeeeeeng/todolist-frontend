import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import MemberItem from './MemberItem';

function MemberList() {
  const [members, setMembers] = useState([]);
  const navigate = useNavigate();

  // 목록 불러오기
  useEffect(() => {
    axios.get('http://localhost:8081/members')
      .then(response => {
        setMembers(response.data);
      })
      .catch(error => {
        console.error("데이터 수신 중 에러 발생:", error);
      });
  }, []);

  //자식(MemberItem)이 업데이트 성공을 알리면 호출될 함수
  const handleMemberUpdated = (updatedMember) => {
    // members 배열에서 기존 멤버를 새 멤버 정보(updatedMember)로 교체
    setMembers(members.map(member =>
      member.memberId === updatedMember.memberId ? updatedMember : member
    ));
  };

  // 자식(MemberItem)이 삭제 성공을 알리면 호출될 함수
  const handleMemberDeleted = (deletedId) => {
    // members 배열에서 해당 ID를 가진 멤버를 제거
    setMembers(members.filter(member => member.memberId !== deletedId));
  };

  return (
    <div>
      <button
        onClick={() => navigate('/SignUp')}
        style={{
          marginBottom: '20px',
          padding: '10px 15px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        회원가입 페이지로 이동
      </button>
      <h1>멤버 목록 (React + VS Code)</h1>
      <ul>
        {members.map(member => (
          // map 안에서 MemberItem 컴포넌트를 렌더링
          <MemberItem
            key={member.memberId}
            member={member}
            onMemberUpdated={handleMemberUpdated} // 업뎃되면 실행
            onMemberDeleted={handleMemberDeleted} // 삭제되면 실행
          />
        ))}
      </ul>
    </div>
  )
}

export default MemberList;