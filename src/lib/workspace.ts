import { initializeApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, User } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Configure Google Provider with Sheets and Drive scopes
const provider = new GoogleAuthProvider();
provider.addScope('https://www.googleapis.com/auth/spreadsheets');
provider.addScope('https://www.googleapis.com/auth/drive');

// Constants for Google Sheets & Drive Folder
export const SPREADSHEET_ID = '17ZCIU6ADjYNG3J1JzU10imTMpG-5lex-Lq4BNM5TnqM';
export const DRIVE_FOLDER_ID = '1kr4NnFMNwihr9lVjeu2KjiUajftR71x4';

export interface BoardPost {
  id: string; // Unique post ID (e.g. POST-123456)
  affiliation: string; // 소속
  name: string; // 이름
  content: string; // 내용
  fileUrl?: string; // 파일링크
  fileName?: string; // 파일명
  fileSize?: string; // 파일 크기
  password: string; // 네자리 비밀번호
  date: string; // 작성일
  status: 'active' | 'deleted' | 'edited'; // 상태
  source: 'cloud' | 'local'; // 데이터 출처
  rowIndex?: number; // Google Sheet 내의 행 번호 (1-based)
}

let cachedAccessToken: string | null = null;
let isSigningIn = false;

// Initialize Google OAuth Listener
export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else {
        // If user is logged in but token is not cached, we prompt or clear
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure();
    }
  });
};

// Sign in with Google Popup
export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Failed to get access token from Firebase Auth');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.error('Sign in error:', error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

// Log out
export const googleSignOut = async () => {
  await auth.signOut();
  cachedAccessToken = null;
};

export const getAccessToken = (): string | null => {
  return cachedAccessToken;
};

export const setAccessToken = (token: string) => {
  cachedAccessToken = token;
};

/**
 * Uploads a file to the specified Google Drive folder.
 */
export async function uploadFileToDrive(accessToken: string, file: File, folderId: string = DRIVE_FOLDER_ID): Promise<{ fileId: string; viewUrl: string; downloadUrl: string }> {
  const metadata = {
    name: file.name,
    parents: [folderId],
  };

  const boundary = 'khnp_drive_upload_boundary';
  const delimiter = `\r\n--${boundary}\r\n`;
  const closeDelimiter = `\r\n--${boundary}--`;

  const reader = new FileReader();
  const fileContentBase64 = await new Promise<string>((resolve, reject) => {
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.substring(result.indexOf(',') + 1);
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const multipartRequestBody =
    delimiter +
    'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
    JSON.stringify(metadata) +
    delimiter +
    `Content-Type: ${file.type || 'application/octet-stream'}\r\n` +
    'Content-Transfer-Encoding: base64\r\n\r\n' +
    fileContentBase64 +
    closeDelimiter;

  const response = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink,webContentLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': `multipart/related; boundary=${boundary}`,
      },
      body: multipartRequestBody,
    }
  );

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Google Drive 파일 업로드 실패: ${errText}`);
  }

  const data = await response.json();

  // Set reader permission so anyone can view/download
  try {
    await fetch(`https://www.googleapis.com/drive/v3/files/${data.id}/permissions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        role: 'reader',
        type: 'anyone',
      }),
    });
  } catch (err) {
    console.warn('파일 공유 권한 부여 실패:', err);
  }

  // Build secure URLs
  const viewUrl = data.webViewLink || `https://drive.google.com/file/d/${data.id}/view`;
  const downloadUrl = `https://drive.google.com/uc?id=${data.id}&export=download`;

  return {
    fileId: data.id,
    viewUrl,
    downloadUrl,
  };
}

/**
 * Appends a board post row to Google Sheets.
 */
export async function appendPostToSheet(accessToken: string, post: BoardPost, spreadsheetId: string = SPREADSHEET_ID): Promise<void> {
  const range = 'A:I'; // ID, 소속, 이름, 내용, 파일링크, 파일명, 비밀번호, 작성일, 상태
  const values = [
    [
      post.id,
      post.affiliation,
      post.name,
      post.content,
      post.fileUrl || '',
      post.fileName || '',
      post.password,
      post.date,
      post.status
    ]
  ];

  // First, verify/create headers if sheet is empty
  try {
    const checkRes = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/A1:I1`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    if (checkRes.ok) {
      const checkData = await checkRes.json();
      if (!checkData.values || checkData.values.length === 0) {
        // Sheet is empty, write headers
        await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/A1:I1?valueInputOption=USER_ENTERED`, {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            values: [['ID', '소속', '이름', '내용', '파일링크', '파일명', '비밀번호', '작성일', '상태']]
          })
        });
      }
    }
  } catch (err) {
    console.warn('헤더 확인 실패:', err);
  }

  const response = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}:append?valueInputOption=USER_ENTERED`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ values })
    }
  );

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Google Sheets 저장 실패: ${errText}`);
  }
}

/**
 * Updates a post row in Google Sheets (either editing content or marking deleted).
 */
export async function updatePostInSheet(
  accessToken: string,
  postId: string,
  updatedFields: Partial<BoardPost>,
  spreadsheetId: string = SPREADSHEET_ID
): Promise<void> {
  // 1. Fetch current values to find the row index
  const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/A:I`, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`시트 데이터 검색 실패: ${errText}`);
  }

  const data = await res.json();
  const rows = data.values || [];
  
  // Find matching row
  let foundRowIndex = -1;
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][0] === postId) {
      foundRowIndex = i + 1; // 1-based index
      break;
    }
  }

  if (foundRowIndex === -1) {
    throw new Error('스프레드시트에서 해당 게시글을 찾을 수 없습니다.');
  }

  // Get current row values
  const currentRow = [...rows[foundRowIndex - 1]];
  // Update fields
  if (updatedFields.affiliation !== undefined) currentRow[1] = updatedFields.affiliation;
  if (updatedFields.name !== undefined) currentRow[2] = updatedFields.name;
  if (updatedFields.content !== undefined) currentRow[3] = updatedFields.content;
  if (updatedFields.fileUrl !== undefined) currentRow[4] = updatedFields.fileUrl || '';
  if (updatedFields.fileName !== undefined) currentRow[5] = updatedFields.fileName || '';
  if (updatedFields.status !== undefined) currentRow[8] = updatedFields.status;

  // Ensure row array has 9 elements
  while (currentRow.length < 9) {
    currentRow.push('');
  }

  // 2. Put updated row back
  const updateResponse = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/A${foundRowIndex}:I${foundRowIndex}?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        values: [currentRow]
      })
    }
  );

  if (!updateResponse.ok) {
    const errText = await updateResponse.text();
    throw new Error(`구글 시트 업데이트 실패: ${errText}`);
  }
}

/**
 * Reads posts directly from Google Sheets using public visualization API.
 * This does NOT require user login, making it fully accessible to guests!
 */
export async function readPostsFromPublicSheet(spreadsheetId: string = SPREADSHEET_ID): Promise<BoardPost[]> {
  const url = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:json`;
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('구글 스프레드시트에서 데이터를 불러오는데 실패했습니다.');
  }

  const text = await response.text();
  // Strip out "google.visualization.Query.setResponse(...)"
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start === -1 || end === -1) {
    throw new Error('스프레드시트 데이터 포맷이 올바르지 않습니다.');
  }

  const jsonString = text.substring(start, end + 1);
  const json = JSON.parse(jsonString);
  const rows = json.table?.rows || [];
  
  const posts: BoardPost[] = [];
  
  // Skip the first row if it's header (gviz does it automatically sometimes, let's verify)
  // Actually, gviz puts headers in json.table.cols, and json.table.rows has only data!
  rows.forEach((row: any, index: number) => {
    const cells = row.c || [];
    
    const getVal = (idx: number) => {
      if (!cells[idx]) return '';
      if (cells[idx].f !== undefined && cells[idx].f !== null) {
        return String(cells[idx].f);
      }
      return cells[idx].v !== null && cells[idx].v !== undefined ? String(cells[idx].v) : '';
    };

    const id = getVal(0);
    const affiliation = getVal(1);
    const name = getVal(2);
    const content = getVal(3);
    const fileUrl = getVal(4);
    const fileName = getVal(5);
    const password = getVal(6);
    const date = getVal(7);
    const status = getVal(8) as any || 'active';

    // Ignore headers row if it leaks, or deleted rows
    if (id && id !== 'ID' && status !== 'deleted') {
      posts.push({
        id,
        affiliation,
        name,
        content,
        fileUrl: fileUrl || undefined,
        fileName: fileName || undefined,
        password,
        date,
        status,
        source: 'cloud',
        rowIndex: index + 2 // Estimated 1-based sheet row index (including headers)
      });
    }
  });

  return posts;
}

// ==========================================
// GOOGLE APPS SCRIPT WEB APP INTEGRATION
// ==========================================

export const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx2Xkwka2PI0omAibjWhnrNu8r7bYI-Mox8bMr5n9xyW3aOmQefP0abdugL_p2z_PHWVg/exec';

/**
 * Reads all posts via Google Apps Script (GET request)
 */
export async function readPostsFromAppsScript(): Promise<BoardPost[]> {
  // We can add cache buster to ensure real-time data
  const response = await fetch(`${APPS_SCRIPT_URL}?_cb=${Date.now()}`);
  if (!response.ok) {
    throw new Error('Google Apps Script 데이터 조회를 실패했습니다.');
  }
  const data = await response.json();
  if (data.error) {
    throw new Error(data.error);
  }
  
  // Map data to BoardPost interface
  return (data as any[]).map(post => ({
    ...post,
    source: 'cloud' as const
  }));
}

/**
 * Creates a new post with optional file attachment via Google Apps Script (POST request)
 */
export async function createPostViaAppsScript(postData: {
  affiliation: string;
  name: string;
  password: string;
  content: string;
  fileName?: string;
  fileData?: string; // base64 string
  fileType?: string;
}): Promise<{ success: boolean; postId: string; fileUrl?: string; fileName?: string; error?: string }> {
  // Use text/plain or simple payload to avoid CORS OPTIONS preflight
  const response = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify({
      action: 'create',
      ...postData
    })
  });
  
  if (!response.ok) {
    throw new Error('Google Apps Script 서버 전송을 실패했습니다.');
  }
  
  const result = await response.json();
  if (result.error) {
    throw new Error(result.error);
  }
  return result;
}

/**
 * Updates an existing post with password validation via Google Apps Script (POST request)
 */
export async function updatePostViaAppsScript(postData: {
  id: string;
  affiliation: string;
  name: string;
  password: string;
  content: string;
}): Promise<{ success: boolean; error?: string }> {
  const response = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify({
      action: 'update',
      ...postData
    })
  });
  
  if (!response.ok) {
    throw new Error('Google Apps Script 서버 전송을 실패했습니다.');
  }
  
  const result = await response.json();
  if (!result.success) {
    throw new Error(result.error || '비밀번호 불일치 혹은 게시글 수정 실패');
  }
  return result;
}

/**
 * Deletes a post with password validation via Google Apps Script (POST request)
 */
export async function deletePostViaAppsScript(postId: string, password: string): Promise<{ success: boolean; error?: string }> {
  const response = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify({
      action: 'delete',
      id: postId,
      password: password
    })
  });
  
  if (!response.ok) {
    throw new Error('Google Apps Script 서버 전송을 실패했습니다.');
  }
  
  const result = await response.json();
  if (!result.success) {
    throw new Error(result.error || '비밀번호 불일치 혹은 게시글 삭제 실패');
  }
  return result;
}

/**
 * Checks member credentials directly via Public Sheets Visualization API
 */
export async function verifyMemberViaPublicSheet(name: string, empId: string, email: string, spreadsheetId: string = SPREADSHEET_ID): Promise<boolean> {
  const url = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:json&sheet=member`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('멤버 시트 조회를 실패했습니다. 스프레드시트의 공유 설정을 확인해 주세요.');
  }

  const text = await response.text();
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start === -1 || end === -1) {
    throw new Error('멤버 시트 데이터 포맷이 올바르지 않습니다.');
  }

  const jsonString = text.substring(start, end + 1);
  const json = JSON.parse(jsonString);
  const rows = json.table?.rows || [];

  const normalizedName = name.trim().toLowerCase();
  const normalizedEmpId = empId.trim().toLowerCase();
  const normalizedEmail = email.trim().toLowerCase();

  for (const row of rows) {
    const cells = row.c || [];
    const getVal = (idx: number) => {
      if (!cells[idx]) return '';
      if (cells[idx].f !== undefined && cells[idx].f !== null) {
        return String(cells[idx].f).trim().toLowerCase();
      }
      return cells[idx].v !== null && cells[idx].v !== undefined ? String(cells[idx].v).trim().toLowerCase() : '';
    };

    // column B (idx 1): 성명, column C (idx 2): 사번, column D (idx 3): 이메일
    const sName = getVal(1);
    const sEmpId = getVal(2);
    const sEmail = getVal(3);

    if (sName === normalizedName && sEmpId === normalizedEmpId && sEmail === normalizedEmail) {
      return true;
    }
  }

  return false;
}

/**
 * Checks member credentials via Google Apps Script (POST request)
 */
export async function verifyMemberViaAppsScript(name: string, empId: string, email: string): Promise<boolean> {
  const response = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify({
      action: 'verify_member',
      name: name.trim(),
      empId: empId.trim(),
      email: email.trim()
    })
  });

  if (!response.ok) {
    throw new Error('Google Apps Script 서버 전송을 실패했습니다.');
  }

  const result = await response.json();
  if (result.error && !result.success) {
    throw new Error(result.error);
  }
  return !!result.success;
}

/**
 * High-reliability combined member verification
 */
export async function verifyMember(name: string, empId: string, email: string): Promise<{ success: boolean; method: 'gas' | 'public_sheet'; error?: string }> {
  try {
    // Try via GAS first
    const gasSuccess = await verifyMemberViaAppsScript(name, empId, email);
    if (gasSuccess) {
      return { success: true, method: 'gas' };
    }
    return { success: false, method: 'gas', error: '입력하신 정보가 회원 명부와 일치하지 않습니다. (성명, 사번, 이메일 일치 여부 확인 요망)' };
  } catch (gasErr: any) {
    console.warn('Google Apps Script 검증 실패, public sheet fallback 실행:', gasErr);
    try {
      // Fallback via reading public sheet directly
      const sheetSuccess = await verifyMemberViaPublicSheet(name, empId, email);
      if (sheetSuccess) {
        return { success: true, method: 'public_sheet' };
      }
      return { success: false, method: 'public_sheet', error: '입력하신 정보가 회원 명부와 일치하지 않습니다. (성명, 사번, 이메일 일치 여부 확인 요망)' };
    } catch (sheetErr: any) {
      console.error('All verification methods failed:', sheetErr);
      return { 
        success: false, 
        method: 'public_sheet', 
        error: `서버 통신 오류가 발생했습니다. 구글 계정 권한 또는 웹 앱 배포 상태를 확인해 주세요. (상세 오류: ${gasErr.message || gasErr})` 
      };
    }
  }
}

