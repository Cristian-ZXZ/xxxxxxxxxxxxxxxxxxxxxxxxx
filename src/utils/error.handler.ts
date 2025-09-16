import { type Response } from "express";
import { type httpErrorStatus } from "../types/types.ts";

const handleHttpError = (res: Response, error: string, code: httpErrorStatus, details?: unknown) => {
    res.status(code).json({
        ok: false,
        error,
        ...(details? { details }: {})
    });
    res.send({error});
}

export { handleHttpError };