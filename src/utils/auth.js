export const saveTokens = (accessToken, refreshToken) => {
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
};

// 액세스 토큰 가져오기
export const getAccessToken = () => {
  return localStorage.getItem('accessToken');
};

// 리프레시 토큰 가져오기
export const getRefreshToken = () => {
  return localStorage.getItem('refreshToken');
};

// 사용자 정보 저장
export const saveUserInfo = (userInfo) => {
  localStorage.setItem('userInfo', JSON.stringify(userInfo));
};

// 사용자 정보 가져오기
export const getUserInfo = () => {
  const userInfo = localStorage.getItem('userInfo');
  return userInfo ? JSON.parse(userInfo) : null;
};

// 로그아웃 (모든 정보 삭제)
export const logout = () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('userInfo');
};

// 로그인 여부 확인
export const isAuthenticated = () => {
  return !!getAccessToken();
};