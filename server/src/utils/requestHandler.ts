import { Request, Response, NextFunction } from "express";

export const requestHandler =
    (fn: any) => (req: Request, res: Response, next: NextFunction) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
