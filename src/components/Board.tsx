import React, { useState, useEffect, useRef } from 'react';
import { 
  FileText, Upload, Trash2, Edit3, Key, Lock, CheckCircle2, AlertCircle, 
  LogIn, LogOut, ChevronDown, ChevronUp, Image as ImageIcon, Download, Eye, RefreshCw 
} from 'lucide-react';
import { 
  BoardPost, googleSignIn, googleSignOut, initAuth, SPREADSHEET_ID, DRIVE_FOLDER_ID,
  uploadFileToDrive, appendPostToSheet, updatePostInSheet, readPostsFromPublicSheet,
  readPostsFromAppsScript, createPostViaAppsScript, updatePostViaAppsScript, deletePostViaAppsScript
} from '../lib/workspace';
import { User } from 'firebase/auth';

export default function Board() {
  // Auth state
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Board state
  const [posts, setPosts] = useState<BoardPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form input state
  const [affiliation, setAffiliation] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [content, setContent] = useState('');
  
  // File state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileBase64, setFileBase64] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Drag and drop state
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Edit/Delete protection state
  const [securityModal, setSecurityModal] = useState<{
    isOpen: boolean;
    type: 'edit' | 'delete';
    post: BoardPost | null;
    passwordInput: string;
    error: string | null;
  }>({
    isOpen: false,
    type: 'edit',
    post: null,
    passwordInput: '',
    error: null,
  });

  // Inline editing state
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [editAffiliation, setEditAffiliation] = useState('');
  const [editName, setEditName] = useState('');

  // Sync state for guest posts
  const [localPosts, setLocalPosts] = useState<BoardPost[]>([]);

  // Initialize Auth
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, accessToken) => {
        setUser(currentUser);
        setToken(accessToken);
      },
      () => {
        setUser(null);
        setToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  // Load Posts
  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      let cloudPosts: BoardPost[] = [];
      let fetchErrorMsg: string | null = null;

      try {
        // Try fetching from Google Apps Script Web App first
        cloudPosts = await readPostsFromAppsScript();
      } catch (gasErr: any) {
        console.warn('Google Apps Script fetch failed, trying direct public sheet API fallback:', gasErr);
        try {
          // Fallback: Read directly from Google Sheets visualization API (fully client-side, zero script dependency)
          cloudPosts = await readPostsFromPublicSheet(SPREADSHEET_ID);
        } catch (sheetErr: any) {
          console.error('Direct public sheet API fetch also failed:', sheetErr);
          fetchErrorMsg = `Apps Script 오류: ${gasErr.message || gasErr} / 시트 조회 오류: ${sheetErr.message || sheetErr}`;
        }
      }

      if (fetchErrorMsg && cloudPosts.length === 0) {
        throw new Error(fetchErrorMsg);
      }
      
      // Filter out deleted posts
      const activeCloud = cloudPosts.filter(p => p.status !== 'deleted');
      
      // 2. Fetch from Local Storage (for offline fallback support)
      const storedLocal = localStorage.getItem('khnp_board_local_posts');
      const parsedLocal: BoardPost[] = storedLocal ? JSON.parse(storedLocal) : [];
      const activeLocal = parsedLocal.filter(p => p.status !== 'deleted');
      setLocalPosts(activeLocal);

      // Merge Cloud posts first, then append Local posts
      const merged = [...activeCloud];
      activeLocal.forEach(local => {
        if (!merged.some(m => m.id === local.id)) {
          merged.push(local);
        }
      });

      // Sort by date descending
      merged.sort((a, b) => {
        const timeA = a.date ? new Date(a.date).getTime() : 0;
        const timeB = b.date ? new Date(b.date).getTime() : 0;
        return timeB - timeA;
      });
      
      setPosts(merged);
    } catch (err: any) {
      console.error('글 불러오기 실패:', err);
      // Fallback: Use Local posts
      const storedLocal = localStorage.getItem('khnp_board_local_posts');
      const parsedLocal: BoardPost[] = storedLocal ? JSON.parse(storedLocal) : [];
      const activeLocal = parsedLocal.filter(p => p.status !== 'deleted');
      
      // Add default mock board posts if everything is completely empty
      if (activeLocal.length === 0) {
        const demoPosts: BoardPost[] = [
          {
            id: 'POST-DEMO1',
            affiliation: '한빛 제1발전소',
            name: '김영수 차장',
            content: '원자로 격납건물 가스 배출밸브 크리프 데이터 정합성 검증 요청 완료했습니다. 빠른 피드백 감사드립니다.',
            date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
            password: '1234',
            status: 'active',
            source: 'local'
          },
          {
            id: 'POST-DEMO2',
            affiliation: '고리 계속운전연구소',
            name: '최현주 연구원',
            content: '계속운전 기술심사 가이드라인 최신 버전을 다운로드하여 참조하시기 바랍니다. 첨부된 매뉴얼을 확인해 주세요.',
            date: new Date(Date.now() - 172800000).toISOString().split('T')[0],
            password: '1234',
            status: 'active',
            source: 'local'
          }
        ];
        localStorage.setItem('khnp_board_local_posts', JSON.stringify(demoPosts));
        setPosts(demoPosts);
        setLocalPosts(demoPosts);
      } else {
        setPosts(activeLocal.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
        setLocalPosts(activeLocal);
      }
      
      setError('구글 Apps Script API 연동 대기 중이거나 일시적 오류가 발생했습니다. 오프라인 로컬 데이터로 대체 로드되었습니다.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Google Login Handler
  const handleGoogleLogin = async () => {
    setIsLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        // Reload posts immediately to get latest cloud version
        fetchPosts();
      }
    } catch (err) {
      console.error('구글 로그인 오류:', err);
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Google Logout Handler
  const handleGoogleLogout = async () => {
    if (window.confirm('구글 동기화 세션을 로그아웃 하시겠습니까?')) {
      await googleSignOut();
      setUser(null);
      setToken(null);
      fetchPosts();
    }
  };

  // Sync all local posts to Google Drive/Sheets
  const handleSyncLocalPosts = async () => {
    if (!token) {
      alert('동기화를 진행하려면 구글 로그인이 필요합니다.');
      return;
    }

    const unsynced = localPosts.filter(p => p.source === 'local');
    if (unsynced.length === 0) {
      alert('동기화할 로컬 오프라인 게시글이 없습니다.');
      return;
    }

    if (!window.confirm(`총 ${unsynced.length}개의 오프라인 게시글을 구글 시트와 드라이브로 동기화하시겠습니까?`)) {
      return;
    }

    setLoading(true);
    try {
      for (const post of unsynced) {
        let finalFileUrl = post.fileUrl;
        
        // If file exists as local base64, we can attempt to upload it or keep it as is
        // Let's mark it as synced
        const syncedPost: BoardPost = {
          ...post,
          source: 'cloud',
        };

        await appendPostToSheet(token, syncedPost, SPREADSHEET_ID);
      }

      // Clear local posts that were synced or update their source to cloud
      const updatedLocal = localPosts.map(p => ({ ...p, source: 'cloud' as const }));
      localStorage.setItem('khnp_board_local_posts', JSON.stringify([]));
      setLocalPosts([]);
      
      alert('모든 오프라인 게시글이 구글 스프레드시트와 성공적으로 연동되었습니다!');
      fetchPosts();
    } catch (err: any) {
      console.error('동기화 실패:', err);
      alert(`동기화 중 오류가 발생했습니다: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Drag & Drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelection(e.dataTransfer.files[0]);
    }
  };

  // Manual File input change
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileSelection(e.target.files[0]);
    }
  };

  const handleFileSelection = (file: File) => {
    // 10MB limit
    if (file.size > 10 * 1024 * 1024) {
      alert('파일 크기는 10MB 이하여야 합니다.');
      return;
    }
    setSelectedFile(file);

    // Create Base64 for local viewing and offline storage
    const reader = new FileReader();
    reader.onload = () => {
      setFileBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleClearFile = () => {
    setSelectedFile(null);
    setFileBase64(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Submit Post
  const handleSubmitPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!affiliation.trim() || !name.trim() || !password.trim() || !content.trim()) {
      alert('모든 입력 칸을 작성해 주세요.');
      return;
    }
    if (password.length !== 4 || isNaN(Number(password))) {
      alert('비밀번호는 숫자 4자리여야 합니다.');
      return;
    }

    setIsUploading(true);
    setUploadProgress(20);

    try {
      let fileDataParam: string | undefined = undefined;
      let fileNameParam: string | undefined = undefined;
      let fileTypeParam: string | undefined = undefined;

      // Prepare attachment file if selected
      if (selectedFile && fileBase64) {
        setUploadProgress(50);
        fileDataParam = fileBase64;
        fileNameParam = selectedFile.name;
        fileTypeParam = selectedFile.type;
      }

      setUploadProgress(75);

      // Save directly to Google Sheet and Drive via Google Apps Script (Zero-Auth, fully accessible to anyone)
      await createPostViaAppsScript({
        affiliation: affiliation.trim(),
        name: name.trim(),
        password: password.trim(),
        content: content.trim(),
        fileName: fileNameParam,
        fileData: fileDataParam,
        fileType: fileTypeParam
      });

      setUploadProgress(100);
      
      // Reset inputs
      setAffiliation('');
      setName('');
      setPassword('');
      setContent('');
      handleClearFile();
      
      alert('게시글과 첨부파일이 구글 클라우드(스프레드시트 및 드라이브)에 성공적으로 등록되었습니다!');
      fetchPosts();
    } catch (err: any) {
      console.error('글 작성 중 오류:', err);
      // Resilient fallback to local storage if Google Apps Script is unreachable
      try {
        const postId = `POST-LOCAL-${Date.now()}`;
        const newPost: BoardPost = {
          id: postId,
          affiliation: affiliation.trim(),
          name: name.trim(),
          content: content.trim(),
          fileUrl: fileBase64 || undefined,
          fileName: selectedFile ? selectedFile.name : undefined,
          fileSize: selectedFile ? formatBytes(selectedFile.size) : undefined,
          password: password.trim(),
          date: new Date().toISOString().split('T')[0],
          status: 'active',
          source: 'local'
        };

        const storedLocal = localStorage.getItem('khnp_board_local_posts');
        const parsedLocal: BoardPost[] = storedLocal ? JSON.parse(storedLocal) : [];
        parsedLocal.push(newPost);
        localStorage.setItem('khnp_board_local_posts', JSON.stringify(parsedLocal));

        // Reset inputs
        setAffiliation('');
        setName('');
        setPassword('');
        setContent('');
        handleClearFile();

        alert(`구글 서버 일시적 연결 실패로 브라우저에 로컬 저장되었습니다. (Apps Script 재시도 가능)\n상세 오류: ${err.message}`);
        fetchPosts();
      } catch (localErr: any) {
        alert(`등록 중 오류가 발생했습니다: ${err.message}`);
      }
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  // Open Security Modal for Edit/Delete verification
  const openSecurityCheck = (post: BoardPost, type: 'edit' | 'delete') => {
    setSecurityModal({
      isOpen: true,
      type,
      post,
      passwordInput: '',
      error: null
    });
  };

  const handleSecurityVerify = async () => {
    const { post, type, passwordInput } = securityModal;
    if (!post) return;

    if (passwordInput !== post.password) {
      setSecurityModal(prev => ({ ...prev, error: '비밀번호 4자리가 일치하지 않습니다.' }));
      return;
    }

    // Pass password, close security check modal
    setSecurityModal(prev => ({ ...prev, isOpen: false }));

    if (type === 'edit') {
      // Enter edit mode
      setEditingPostId(post.id);
      setEditContent(post.content);
      setEditAffiliation(post.affiliation);
      setEditName(post.name);
    } else {
      // Execute Delete
      if (!window.confirm('정말로 이 게시글을 삭제하시겠습니까?')) return;
      
      setLoading(true);
      try {
        if (post.source === 'cloud') {
          // Delete via Google Apps Script Web App
          await deletePostViaAppsScript(post.id, passwordInput);
        } else {
          // Delete from LocalStorage
          const storedLocal = localStorage.getItem('khnp_board_local_posts');
          const parsedLocal: BoardPost[] = storedLocal ? JSON.parse(storedLocal) : [];
          const updatedLocal = parsedLocal.map(p => p.id === post.id ? { ...p, status: 'deleted' as const } : p);
          localStorage.setItem('khnp_board_local_posts', JSON.stringify(updatedLocal));
        }
        
        alert('성공적으로 삭제되었습니다.');
        fetchPosts();
      } catch (err: any) {
        console.error('삭제 오류:', err);
        alert(`삭제 중 오류가 발생했습니다: ${err.message}`);
      } finally {
        setLoading(false);
      }
    }
  };

  // Submit Inline Edit
  const handleSaveEdit = async (post: BoardPost) => {
    if (!editAffiliation.trim() || !editName.trim() || !editContent.trim()) {
      alert('모든 값을 입력해 주세요.');
      return;
    }

    setLoading(true);
    try {
      if (post.source === 'cloud') {
        // Update via Google Apps Script Web App
        await updatePostViaAppsScript({
          id: post.id,
          affiliation: editAffiliation.trim(),
          name: editName.trim(),
          password: post.password, // Original verified password
          content: editContent.trim()
        });
      } else {
        // Save to LocalStorage
        const storedLocal = localStorage.getItem('khnp_board_local_posts');
        const parsedLocal: BoardPost[] = storedLocal ? JSON.parse(storedLocal) : [];
        const updatedLocal = parsedLocal.map(p => p.id === post.id ? { 
          ...p, 
          affiliation: editAffiliation.trim(), 
          name: editName.trim(), 
          content: editContent.trim(),
          status: 'edited' as const
        } : p);
        localStorage.setItem('khnp_board_local_posts', JSON.stringify(updatedLocal));
      }

      alert('게시글이 성공적으로 수정되었습니다.');
      setEditingPostId(null);
      fetchPosts();
    } catch (err: any) {
      console.error('수정 오류:', err);
      alert(`수정 중 오류가 발생했습니다: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Formatting utility
  const formatBytes = (bytes: number, decimals = 1) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  // Check if file is image based on file name or data URI
  const isImageFile = (fileName?: string, url?: string) => {
    if (url && url.startsWith('data:image/')) return true;
    if (!fileName) return false;
    const ext = fileName.split('.').pop()?.toLowerCase();
    return ['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp', 'bmp'].includes(ext || '');
  };

  // Extract Drive ID for rendering or downloading if needed
  const getDriveFileId = (url?: string): string | null => {
    if (!url) return null;
    const matchD = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (matchD && matchD[1]) return matchD[1];
    const matchUc = url.match(/id=([a-zA-Z0-9_-]+)/);
    if (matchUc && matchUc[1]) return matchUc[1];
    return null;
  };

  return (
    <section id="board" className="py-20 sm:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-xs font-bold mb-4">
            <FileText className="h-3.5 w-3.5" />
            <span>KHNP-CRI 실시간 연동 소통망</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            통합 기술 <span className="text-blue-600">문의 게시판</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            원전 종사자 및 협력 기관이 자유롭게 기술 자문, 문의글, 방명록을 남기고 파일을 공유하는 상호작용 게시판입니다. 구글 드라이브 폴더와 스프레드시트에 안전하게 실시간 동기화됩니다.
          </p>
        </div>

        {/* Sync Status Banner */}
        <div className="mb-8 bg-slate-900 text-slate-300 rounded-2xl border border-slate-800 p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 animate-pulse">
              <RefreshCw className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </div>
                <h3 className="text-sm font-bold text-white leading-tight">
                  구글 클라우드 실시간 API 직접 연동 가동 중
                </h3>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 leading-normal max-w-xl">
                작성하신 게시글과 대용량 첨부파일은 구글 드라이브 및 스프레드시트에 직접 분산 저장됩니다. 다른 사용자는 별도의 구글 로그인 없이도 안전하고 빠르게 글을 확인하고 첨부파일을 다운로드할 수 있습니다.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full md:w-auto">
            <button
              onClick={fetchPosts}
              className="w-full md:w-auto flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition-all border border-slate-700 cursor-pointer"
              title="게시글 실시간 새로고침"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>실시간 새로고침</span>
            </button>
          </div>
        </div>

        {/* Board Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Post Creation Form Column (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm relative">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Edit3 className="h-4 w-4 text-blue-600" />
              <span>문의글 / 기술 방명록 쓰기</span>
            </h3>

            <form onSubmit={handleSubmitPost} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {/* Affiliation */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">소속 기관</label>
                  <input
                    type="text"
                    placeholder="예: 한수원 고리본부"
                    value={affiliation}
                    onChange={(e) => setAffiliation(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    required
                  />
                </div>
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">작성자 이름</label>
                  <input
                    type="text"
                    placeholder="예: 홍길동 연구원"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Key className="h-3 w-3 text-slate-500" />
                  <span>비밀번호 (숫자 4자리)</span>
                  <span className="text-[10px] text-slate-400 font-normal">(글 수정, 삭제 시 필수)</span>
                </label>
                <input
                  type="password"
                  placeholder="예: 1234"
                  maxLength={4}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  required
                />
              </div>

              {/* Content */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">문의 내용</label>
                <textarea
                  placeholder="자문 요청, 규제 정합성 의견, 또는 방명록 인사말을 작성해 주세요."
                  rows={5}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none leading-relaxed"
                  required
                />
              </div>

              {/* File Upload (supports drag-and-drop & manual selector) */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex justify-between">
                  <span>첨부 파일 등록</span>
                  <span className="text-[10px] text-slate-500 font-medium">최대 10MB 이하</span>
                </label>
                
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all flex flex-col items-center justify-center ${
                    isDragOver 
                      ? 'border-blue-500 bg-blue-50/50' 
                      : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50/50'
                  }`}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <Upload className={`h-6 w-6 mb-2 ${isDragOver ? 'text-blue-500 animate-bounce' : 'text-slate-400'}`} />
                  
                  {selectedFile ? (
                    <div className="text-left w-full bg-slate-50 p-2.5 rounded-lg border border-slate-150 flex items-center justify-between">
                      <div className="flex items-center gap-2 truncate">
                        {isImageFile(selectedFile.name) ? (
                          <ImageIcon className="h-4 w-4 text-blue-500 shrink-0" />
                        ) : (
                          <FileText className="h-4 w-4 text-slate-400 shrink-0" />
                        )}
                        <div className="truncate">
                          <p className="text-[11px] font-bold text-slate-800 truncate leading-tight">{selectedFile.name}</p>
                          <p className="text-[9px] text-slate-400 font-mono mt-0.5">{formatBytes(selectedFile.size)}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClearFile();
                        }}
                        className="p-1 hover:bg-slate-200 rounded-md text-slate-400 hover:text-rose-500 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <p className="text-xs font-semibold text-slate-700">이곳에 파일을 드래그하여 드롭하거나 클릭하세요.</p>
                      <p className="text-[10px] text-slate-400 mt-1">첨부 이미지는 등록 완료 시 게시글 상세에서 인라인으로 즉시 노출됩니다.</p>
                    </>
                  )}
                </div>
              </div>

              {/* Upload Progress Bar */}
              {isUploading && (
                <div className="space-y-1 pt-1">
                  <div className="flex justify-between text-[10px] text-slate-600 font-bold">
                    <span>데이터 업로드 및 시트 기록 중...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isUploading}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-300 text-white font-extrabold text-xs sm:text-sm py-3 rounded-xl transition-all shadow-lg shadow-blue-500/10 cursor-pointer flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{token ? '구글 클라우드에 게시하기' : '로컬 임시 등록하기'}</span>
              </button>
            </form>
          </div>

          {/* Posts List Column (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                <span>등록된 기술 게시글 목록</span>
                <span className="text-xs font-normal text-slate-500 font-mono">({posts.length}건)</span>
              </h3>
              
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] bg-slate-150 text-slate-700 font-bold px-2 py-0.5 rounded-full">
                  실시간 연동 완료
                </span>
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-16 text-slate-500 space-y-3 bg-white rounded-2xl border border-slate-200">
                <RefreshCw className="h-8 w-8 text-blue-500 animate-spin" />
                <p className="text-xs font-semibold">구글 스프레드시트 데이터 동기화 로드 중...</p>
              </div>
            ) : posts.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-6 text-slate-400">
                <AlertCircle className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs font-bold">등록된 게시글이 없습니다.</p>
                <p className="text-[10px] text-slate-500 mt-1">왼쪽 폼을 이용하여 첫 번째 의견을 등록해 보세요!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {posts.map((post) => {
                  const isEditing = editingPostId === post.id;
                  const fileId = getDriveFileId(post.fileUrl);
                  // Secure preview URL for drive images
                  const previewUrl = fileId 
                    ? `https://drive.google.com/thumbnail?id=${fileId}&sz=w800` 
                    : post.fileUrl;

                  return (
                    <div 
                      key={post.id}
                      className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:border-blue-100 transition-all text-left space-y-4 relative overflow-hidden"
                    >
                      {/* Top row */}
                      <div className="flex justify-between items-start gap-3">
                        {isEditing ? (
                          <div className="grid grid-cols-2 gap-3 flex-grow">
                            <input
                              type="text"
                              value={editAffiliation}
                              onChange={(e) => setEditAffiliation(e.target.value)}
                              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900"
                              placeholder="소속"
                            />
                            <input
                              type="text"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900"
                              placeholder="이름"
                            />
                          </div>
                        ) : (
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-xs font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                                {post.affiliation}
                              </span>
                              <span className="text-xs font-bold text-slate-800">
                                {post.name}
                              </span>
                              <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full ${
                                post.source === 'cloud' 
                                  ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                                  : 'bg-amber-50 text-amber-600 border border-amber-100'
                              }`}>
                                {post.source === 'cloud' ? '구글 연동' : '오프라인 저장'}
                              </span>
                            </div>
                            <span className="text-[10px] text-slate-400 mt-1 block font-mono">
                              작성일: {post.date}
                            </span>
                          </div>
                        )}

                        {/* Edit/Delete actions */}
                        <div className="flex items-center gap-1 shrink-0">
                          {isEditing ? (
                            <>
                              <button
                                onClick={() => handleSaveEdit(post)}
                                className="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-[10px] font-extrabold transition-all"
                              >
                                저장
                              </button>
                              <button
                                onClick={() => setEditingPostId(null)}
                                className="px-2.5 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-md text-[10px] font-extrabold transition-all"
                              >
                                취소
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => openSecurityCheck(post, 'edit')}
                                className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-blue-600 transition-colors"
                                title="수정"
                              >
                                <Edit3 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => openSecurityCheck(post, 'delete')}
                                className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-rose-600 transition-colors"
                                title="삭제"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Content block */}
                      <div className="text-xs text-slate-700 leading-relaxed font-normal whitespace-pre-wrap pt-1">
                        {isEditing ? (
                          <textarea
                            value={editContent}
                            onChange={(e) => setEditContent(e.target.value)}
                            rows={4}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                          />
                        ) : (
                          post.content
                        )}
                      </div>

                      {/* Attachment file area */}
                      {post.fileUrl && (
                        <div className="space-y-2 border-t border-slate-100 pt-3">
                          <span className="text-[10px] font-bold text-slate-500 block">
                            첨부 파일
                          </span>
                          
                          {/* File detail container */}
                          <div className="bg-slate-50 rounded-xl border border-slate-200 p-2.5 flex items-center justify-between gap-3 text-left">
                            <div className="flex items-center gap-2 truncate">
                              <FileText className="h-4.5 w-4.5 text-blue-500 shrink-0" />
                              <div className="truncate">
                                <p className="text-[11px] font-bold text-slate-800 truncate">
                                  {post.fileName || '첨부파일'}
                                </p>
                                {post.fileSize && (
                                  <p className="text-[9px] text-slate-400 font-mono mt-0.5">
                                    용량: {post.fileSize}
                                  </p>
                                )}
                              </div>
                            </div>

                            <div className="flex gap-1.5 shrink-0">
                              <a
                                href={post.fileUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 shadow-sm"
                              >
                                <Eye className="h-3 w-3" />
                                <span>보기</span>
                              </a>
                              <a
                                href={post.fileUrl}
                                download={post.fileName || 'download'}
                                className="p-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-[10px] font-extrabold transition-all flex items-center gap-1 shadow-sm shadow-blue-500/5"
                              >
                                <Download className="h-3 w-3" />
                                <span>다운로드</span>
                              </a>
                            </div>
                          </div>

                          {/* Image preview inline block if the file is an image */}
                          {isImageFile(post.fileName, post.fileUrl) && (
                            <div className="relative mt-2 rounded-xl overflow-hidden border border-slate-150 max-h-52 bg-slate-100/50 flex items-center justify-center">
                              <img 
                                src={previewUrl} 
                                alt={post.fileName || "첨부 이미지"} 
                                className="max-w-full max-h-52 object-contain hover:scale-[1.01] transition-transform duration-300"
                                referrerPolicy="no-referrer"
                                onError={(e) => {
                                  // Fallback to post.fileUrl directly if preview thumbnail fails
                                  if (e.currentTarget.src !== post.fileUrl) {
                                    e.currentTarget.src = post.fileUrl || '';
                                  }
                                }}
                              />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Security Password Check Modal */}
      {securityModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-sm w-full p-6 shadow-2xl relative text-left space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">
                  게시글 수정/삭제 인증
                </h4>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  글 작성 시 입력한 숫자 4자리 비밀번호를 입력해 주세요.
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">비밀번호 입력</label>
              <input
                type="password"
                maxLength={4}
                placeholder="****"
                value={securityModal.passwordInput}
                onChange={(e) => setSecurityModal(prev => ({ ...prev, passwordInput: e.target.value, error: null }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-center font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500/25"
                required
              />
              {securityModal.error && (
                <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 pt-1">
                  <AlertCircle className="h-3 w-3" />
                  <span>{securityModal.error}</span>
                </p>
              )}
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                onClick={() => setSecurityModal(prev => ({ ...prev, isOpen: false }))}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all"
              >
                닫기
              </button>
              <button
                onClick={handleSecurityVerify}
                className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all"
              >
                비밀번호 확인
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
