/**
 * 계속운전연구소 (Nuclear Lifetime Assessment & Safety)
 * 통합 기술 문의 게시판을 위한 Google Apps Script (code.gs)
 * 
 * [설정 방법]
 * 1. 구글 스프레드시트(https://docs.google.com/spreadsheets/d/17ZCIU6ADjYNG3J1JzU10imTMpG-5lex-Lq4BNM5TnqM/edit)에서 [확장 프로그램] > [Apps Script]를 클릭합니다.
 * 2. 기존 코드를 모두 지우고 본 코드 전체를 복사하여 붙여넣습니다.
 * 3. 상단의 드라이브 폴더 ID와 스프레드시트 ID가 맞는지 확인합니다. (기본 설정 완료)
 * 4. 우측 상단의 [배포] > [새 배포]를 누릅니다.
 * 5. 유형 선택(톱니바퀴)에서 [웹 앱]을 선택합니다.
 * 6. 웹 앱 설정:
 *    - 설명: 계속운전연구소 게시판 API
 *    - 다음 사용자 권한으로 실행: '나(본인 계정)'
 *    - 액세스 권한이 있는 사용자: '모든 사용자(Anyone)' <-- 중요! (로그인 없이 누구나 파일 업로드 및 조회 가능)
 * 7. [배포]를 클릭하고 권한 승인(액세스 허용)을 완료합니다.
 * 8. 생성된 "웹 앱 URL"을 복사해 둡니다.
 */

// 글로벌 연동 ID 설정
const SPREADSHEET_ID = '17ZCIU6ADjYNG3J1JzU10imTMpG-5lex-Lq4BNM5TnqM';
const DRIVE_FOLDER_ID = '1kr4NnFMNwihr9lVjeu2KjiUajftR71x4';

/**
 * CORS 헤더를 추가하여 응답하는 헬퍼 함수
 */
function createJsonResponse(data) {
  const jsonString = JSON.stringify(data);
  return ContentService.createTextOutput(jsonString)
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * GET 요청 처리: 게시판 목록 조회
 * URL에 ?action=read 형태로 호출 시 스프레드시트에서 게시글 목록을 JSON으로 반환합니다. (로그인 불필요)
 */
function doGet(e) {
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
    const dataRange = sheet.getDataRange();
    const values = dataRange.getValues();
    
    if (values.length <= 1) {
      return createJsonResponse([]);
    }
    
    const headers = values[0];
    const posts = [];
    
    for (let i = 1; i < values.length; i++) {
      const row = values[i];
      const status = row[8] || 'active';
      
      // 삭제되지 않은 게시글만 반환
      if (status !== 'deleted') {
        posts.push({
          id: row[0],
          affiliation: row[1],
          name: row[2],
          content: row[3],
          fileUrl: row[4] || '',
          fileName: row[5] || '',
          password: String(row[6]),
          date: (() => {
            try {
              if (row[7]) {
                const d = new Date(row[7]);
                if (!isNaN(d.getTime())) {
                  return Utilities.formatDate(d, Session.getScriptTimeZone(), "yyyy-MM-dd");
                }
              }
            } catch (err) {}
            // Fallback to today if date is missing/invalid
            return Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd");
          })(),
          status: status
        });
      }
    }
    
    // 최신글이 먼저 보이도록 역순 정렬
    posts.reverse();
    
    return createJsonResponse(posts);
  } catch (error) {
    return createJsonResponse({ error: error.toString() });
  }
}

/**
 * POST 요청 처리: 게시글 신규 등록, 수정 및 삭제
 */
function doPost(e) {
  try {
    const postData = JSON.parse(e.postData.contents);
    const action = postData.action; // 'create', 'update', 'delete'
    
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheets()[0];
    
    if (action === 'create') {
      return handleCreate(sheet, postData);
    } else if (action === 'update') {
      return handleUpdate(sheet, postData);
    } else if (action === 'delete') {
      return handleDelete(sheet, postData);
    } else if (action === 'verify_member') {
      return handleVerifyMember(ss, postData);
    } else {
      return createJsonResponse({ success: false, error: '올바르지 않은 작업 유형(action)입니다.' });
    }
  } catch (error) {
    return createJsonResponse({ success: false, error: error.toString() });
  }
}

/**
 * 신규 글 및 파일 저장 처리
 */
function handleCreate(sheet, data) {
  let fileUrl = '';
  let fileName = data.fileName || '';
  
  // 1. 파일이 첨부되었을 경우 구글 드라이브에 직접 업로드 진행
  if (data.fileData && data.fileName) {
    const folder = DriveApp.getFolderById(DRIVE_FOLDER_ID);
    
    // Base64 디코딩 및 블롭(Blob) 객체 생성
    const decodedData = Utilities.base64Decode(data.fileData.split(',')[1]);
    const blob = Utilities.newBlob(decodedData, data.fileType || 'application/octet-stream', data.fileName);
    
    // 파일 저장
    const file = folder.createFile(blob);
    
    // 파일 링크 전체 공개 권한 부여 (누구나 조회 및 다운로드 가능)
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    
    // 다운로드용 스트림 URL 생성
    fileUrl = 'https://drive.google.com/uc?id=' + file.getId() + '&export=download';
  }
  
  const postId = 'POST-' + Date.now();
  const todayStr = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd");
  
  // 행 추가 데이터: ID, 소속, 이름, 내용, 파일링크, 파일명, 비밀번호, 작성일, 상태
  const newRow = [
    postId,
    data.affiliation,
    data.name,
    data.content,
    fileUrl,
    fileName,
    String(data.password),
    todayStr,
    'active'
  ];
  
  sheet.appendRow(newRow);
  
  return createJsonResponse({
    success: true,
    postId: postId,
    fileUrl: fileUrl,
    fileName: fileName
  });
}

/**
 * 게시글 수정 처리
 */
function handleUpdate(sheet, data) {
  const values = sheet.getDataRange().getValues();
  const postId = data.id;
  let foundRowIndex = -1;
  
  for (let i = 1; i < values.length; i++) {
    if (values[i][0] === postId) {
      foundRowIndex = i + 1; // 1-based index
      break;
    }
  }
  
  if (foundRowIndex === -1) {
    return createJsonResponse({ success: false, error: '수정할 게시글을 찾을 수 없습니다.' });
  }
  
  // 비밀번호 검증
  const originalPassword = String(values[foundRowIndex - 1][6]);
  if (originalPassword !== String(data.password)) {
    return createJsonResponse({ success: false, error: '비밀번호가 일치하지 않습니다.' });
  }
  
  // 지정 열 업데이트 (소속, 이름, 내용 수정 및 상태 변경)
  sheet.getRange(foundRowIndex, 2).setValue(data.affiliation); // 소속
  sheet.getRange(foundRowIndex, 3).setValue(data.name);        // 이름
  sheet.getRange(foundRowIndex, 4).setValue(data.content);     // 내용
  sheet.getRange(foundRowIndex, 9).setValue('edited');          // 상태
  
  return createJsonResponse({ success: true });
}

/**
 * 게시글 삭제 처리 (소프트 삭제 - 상태값을 'deleted'로 변경하여 비활성화)
 */
function handleDelete(sheet, data) {
  const values = sheet.getDataRange().getValues();
  const postId = data.id;
  let foundRowIndex = -1;
  
  for (let i = 1; i < values.length; i++) {
    if (values[i][0] === postId) {
      foundRowIndex = i + 1;
      break;
    }
  }
  
  if (foundRowIndex === -1) {
    return createJsonResponse({ success: false, error: '삭제할 게시글을 찾을 수 없습니다.' });
  }
  
  // 비밀번호 검증
  const originalPassword = String(values[foundRowIndex - 1][6]);
  if (originalPassword !== String(data.password)) {
    return createJsonResponse({ success: false, error: '비밀번호가 일치하지 않습니다.' });
  }
  
  // 상태값을 'deleted'로 변경
  sheet.getRange(foundRowIndex, 9).setValue('deleted');
  
  return createJsonResponse({ success: true });
}

/**
 * member 탭에서 성명, 사번, 이메일이 일치하는지 검증
 */
function handleVerifyMember(ss, data) {
  const name = String(data.name || '').trim().toLowerCase();
  const empId = String(data.empId || '').trim().toLowerCase();
  const email = String(data.email || '').trim().toLowerCase();
  
  if (!name || !empId || !email) {
    return createJsonResponse({ success: false, error: '성명, 사번, 이메일을 모두 입력해 주세요.' });
  }
  
  const memberSheet = ss.getSheetByName('member');
  if (!memberSheet) {
    return createJsonResponse({ success: false, error: '스프레드시트에 member 시트(탭)가 존재하지 않습니다.' });
  }
  
  const values = memberSheet.getDataRange().getValues();
  if (values.length <= 1) {
    return createJsonResponse({ success: false, error: '등록된 회원 정보가 없습니다.' });
  }
  
  // B열: 성명, C열: 사번, D열: 이메일
  // 0-based index: Column B = Index 1, Column C = Index 2, Column D = Index 3
  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    const sName = String(row[1] || '').trim().toLowerCase();
    const sEmpId = String(row[2] || '').trim().toLowerCase();
    const sEmail = String(row[3] || '').trim().toLowerCase();
    
    if (sName === name && sEmpId === empId && sEmail === email) {
      return createJsonResponse({ success: true, message: '인증 성공' });
    }
  }
  
  return createJsonResponse({ success: false, error: '입력하신 정보와 일치하는 회원 데이터를 찾을 수 없습니다. (성명, 사번, 이메일을 다시 확인해 주세요.)' });
}

