export type ServerError = {
    status: number; 
    message?: string;
    data?: string; 
    body?: string;
    noticeMessage?: string;
};

export type SerializedError = {
    name?: string;
    message?: string;
    stack?: string;
    code?: string;
}