import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

function MemberDetail() {
  // URL 경로에서 :id 값을 가져오기
  const { id } = useParams(); 
  const [member, setMember] = useState(null);

  // 컴포넌트 로드 시 백엔드 API 호출
  useEffect(() => {
    axios.get(`http://localhost:8081/members/${id}`)
      .then(response => {
        setMember(response.data);
      })
      .catch(error => {
        console.error('멤버 상세 정보 수신 에러:', error);
      });
  }, [id]); // id 값이 바뀔 때마다 다시 호출

  // 로딩 중일 때 표시
  if (!member) {
    return <div>로딩 중...</div>;
  }

  // 멤버 정보 렌더링
  return (
    <div>
      <h1>멤버 상세 정보</h1>
      <p><strong>ID:</strong> {member.memberId}</p>
      <p><strong>이름:</strong> {member.memberName}</p>
      <br />
      <Link to="/">[목록으로 돌아가기]</Link>
    </div>
  );
}

export default MemberDetail;