import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function MemberItem({ member, onMemberUpdated, onMemberDeleted }) {
  // 수정 모드와 수정 중인 이름을 내부 state로 관리
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(member.memberName);

  // 모든 핸들러가 Item 내부로 이동 ---

  // [수정] 버튼 클릭
  const handleEditClick = () => {
    setIsEditing(true);
    // 현재 이름을 input에 채움 (이미 state에 있음)
  };

  // [취소] 버튼 클릭
  const handleCancelClick = () => {
    setIsEditing(false);
    setEditName(member.memberName); // 원래 이름으로 복구
  };

  // [저장] 버튼 클릭 (API 호출)
  const handleUpdate = () => {
    const updateDto = {
      memberName: editName,
      password: null,
    };

    axios.put(`http://localhost:8081/members/${member.memberId}`, updateDto)
      .then(response => {
        // API 성공 시 MemberList에 알림
        onMemberUpdated(response.data);
        // 수정 모드 해제
        setIsEditing(false);
      })
      .catch(error => console.error('업데이트 중 에러:', error));
  };

  // [삭제] 버튼 클릭 (API 호출)
  const handleDelete = () => {
    if (!window.confirm("정말로 삭제하시겠습니까?")) {
      return;
    }

    axios.delete(`http://localhost:8081/members/${member.memberId}`)
      .then(() => {
        // API 성공 시 MemberList에 알림
        onMemberDeleted(member.memberId);
      })
      .catch(error => console.error('삭제 중 에러 발생:', error));
  };


  // 렌더링 로직 (기존 3항 연산자 부분)
  return (
    <li>
      {isEditing ? (
        // --- [참] : 수정 모드 뷰 ---
        <>
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />
          <button onClick={handleUpdate}>저장</button>
          <button onClick={handleCancelClick}>취소</button>
        </>
      ) : (
        // --- [거짓] : 일반 모드 뷰 ---
        <>
          <Link to={`/members/${member.memberId}`}>
            {member.memberId} : {member.memberName}
          </Link>
          <button
            onClick={handleEditClick} 
            style={{ marginLeft: '10px' }}
          >
            수정
          </button>
          <button
            onClick={handleDelete}
            style={{ marginLeft: '5px' }}
          >
            삭제
          </button>
        </>
      )}
    </li>
  );
}

export default MemberItem;