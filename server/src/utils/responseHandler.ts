export interface SuccessResponse<T = any> {
  success: true;
  message?: string;
  data?: T;
}

export interface ErrorResponse {
  success: false;
  message: string;
  errors?: any;
}

const sendSuccess = <T>(
  res: any,
  message: string = "Success",
  data?: T,
  status: number = 200
) => {
  const response: SuccessResponse<T> = {
    success: true,
    message,
    data
  };
  return res.status(status).json(response);
};

const sendError = (
  res: any,
  message: string = "Something went wrong",
  status: number = 500,
  errors?: any
) => {
  const response: ErrorResponse = {
    success: false,
    message,
    errors
  };
  return res.status(status).json(response);
};

export { sendSuccess, sendError };