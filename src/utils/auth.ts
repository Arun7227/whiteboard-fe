export const getAuthToken = ():string | null => localStorage.getItem("authToken");
export const setAuthToken = (token:string):void => localStorage.setItem("authToken", token);
export const getRefreshToken = ():string | null => localStorage.getItem("refreshToken");
export const setRefreshToken = (token:string):void => localStorage.setItem("refreshToken", token);
export const setAuthUser=(user:any)=> localStorage.setItem("authUser", JSON.stringify(user));
export const getAuthUser=()=> localStorage.getItem("authUser");
export const clearAuth = ():void => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("authUser");
};
