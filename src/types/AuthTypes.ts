import { type ReactNode } from "react";

interface DataLogin{
    email:string,
    password:string,
};

interface UserInfo {
    id:string ,
    email: string,
    name: string,
    role: string
};
interface LoginResponse {
    access_token:string,
    user: UserInfo
};

interface ChildrenType {
    children:ReactNode
};

interface DataRegister{
    email:string,
    password:string,
    firstName:string,
    lastName:string,
};
interface AuthAPI {
    login:(data: DataLogin) => Promise<{ success: boolean; error?: undefined; } | { success: boolean; error: string; }>,
    register:(data: DataRegister) => Promise<{ success: boolean; error?: undefined; } | { success: boolean; error: string; }>,
    logout:()=>void
    loading:boolean,
    user:UserInfo|null,
    isAuthenticated: boolean
};
type StatusType = "error"|"success"|"warning"|"info";

interface MessageType {
    text:string|undefined,
    status:StatusType,
};
export type{
    AuthAPI,
    ChildrenType,
    LoginResponse,
    DataLogin,
    UserInfo,
    DataRegister,
    MessageType,
};